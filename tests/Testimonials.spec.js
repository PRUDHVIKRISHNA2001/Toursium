import { test, expect } from '@playwright/test';

async function scrollToAndVerifyVisible(page, locator) {
  const element = page.locator(locator);
  await expect(element).toBeAttached();
  await element.scrollIntoViewIfNeeded();
  await expect(element).toBeVisible();
}

test('TRM_TC40 to TRM_TC43', async ({ page }) => {
  await page.goto('/');

  await scrollToAndVerifyVisible(page, "//h1[@class='my-4 py-2 ps-3']");
  await scrollToAndVerifyVisible(page, "(//div[@class='font-weight-bold card-title h5'])[2]");
  await scrollToAndVerifyVisible(page, "(//div[@class='font-weight-bold card-title h5'])[3]");
  await scrollToAndVerifyVisible(page, "(//div[@class='font-weight-bold card-title h5'])[1]");
});
