import { test, expect } from '@playwright/test';

test('PWA manifest and service worker assets are registered', async ({ page, request }) => {
  const manifest = await request.get('/manifest.json');
  expect(manifest.ok()).toBeTruthy();
  const data = await manifest.json();
  expect(data.display).toBe('standalone');
  expect(data.icons.some((icon: { sizes: string }) => icon.sizes === '192x192')).toBeTruthy();
  expect(data.icons.some((icon: { sizes: string }) => icon.sizes === '512x512')).toBeTruthy();

  await page.goto('/');
  await expect(page.locator('link[rel="manifest"]')).toHaveAttribute('href', 'manifest.json');
  expect(await page.evaluate(() => 'serviceWorker' in navigator)).toBeTruthy();
});
