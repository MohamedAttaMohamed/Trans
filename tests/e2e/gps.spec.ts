import { test, expect } from '@playwright/test';

async function mockGeolocation(page: import('@playwright/test').Page, code: number) {
  await page.addInitScript((mockCode) => {
    Object.defineProperty(navigator, 'geolocation', {
      configurable: true,
      value: {
        getCurrentPosition: (_success: PositionCallback, error: PositionErrorCallback) =>
          error({ code: mockCode, message: 'mock', PERMISSION_DENIED: 1, POSITION_UNAVAILABLE: 2, TIMEOUT: 3 } as PositionError),
        watchPosition: (_success: PositionCallback, error: PositionErrorCallback) =>
          error({ code: mockCode, message: 'mock', PERMISSION_DENIED: 1, POSITION_UNAVAILABLE: 2, TIMEOUT: 3 } as PositionError),
        clearWatch: () => undefined,
      },
    });
  }, code);
}

test('GPS timeout does not show a GPS unavailable warning', async ({ page }) => {
  await mockGeolocation(page, 3);
  await page.goto('/');
  await expect(page.locator('#gps-alert')).toHaveClass(/hidden/);
});

test('GPS unavailable fallback leaves search usable', async ({ page }) => {
  await mockGeolocation(page, 2);
  await page.goto('/');
  await page.locator('#search-input').waitFor({ state: 'visible' });
  await page.locator('#search-input').fill('Police Academy');
  await expect(page.getByText('Police Academy', { exact: true }).first()).toBeVisible();
});
