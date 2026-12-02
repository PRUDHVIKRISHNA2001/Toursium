import { test, expect } from '@playwright/test';

async function scrollToAndVerifyVisible(page, locator) {
  const element = page.locator(locator);
  await expect(element).toBeAttached();
  await element.scrollIntoViewIfNeeded();
  await expect(element).toBeVisible();
}

test('TRM_TC16 to TRM_TC22', async ({ page }) => {
  await page.goto('/');

  await scrollToAndVerifyVisible(page, "(//h1[@class='my-2 py-2 ps-3'])[1]");
  await scrollToAndVerifyVisible(page, "(//h1[@class='my-2 py-2 ps-3'])[2]");
  await scrollToAndVerifyVisible(page, "(//div[@class='bannerpic bg-cover bg-center'])[1]");
  await scrollToAndVerifyVisible(page, "(//div[@class='bannerpic bg-cover bg-center'])[2]");
});
