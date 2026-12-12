import { test, expect } from '@playwright/test';

test('Police Academy is searchable and selectable', async ({ page }) => {
  await page.goto('/');
  await page.locator('#search-input').waitFor({ state: 'visible' });
  await page.waitForFunction(() => typeof (window as unknown as { PersonalStore?: unknown }).PersonalStore !== 'undefined');
  await page.locator('#search-input').click();
  await page.locator('#search-input').fill('Police Academy');
  await expect(page.getByText('Police Academy', { exact: true }).first()).toBeVisible();

  await page.getByText('Police Academy', { exact: true }).first().click();
  await expect(page.locator('#route-sheet')).not.toHaveClass(/hidden/);
  await expect(page.locator('#route-title')).toContainText('Police Academy');
});

test('Arabic Police Academy query finds local results', async ({ page }) => {
  await page.goto('/');
  await page.locator('#btn-toggle-lang').click();
  await page.locator('#search-input').fill('اكاديمية الشرطة');
  await expect(page.getByText('Police Academy', { exact: true }).first()).toBeVisible();
});
