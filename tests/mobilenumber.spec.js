import { test, expect } from '@playwright/test';

async function openApplication(page) {
  await page.goto('/blogs');
  await expect(page).toHaveURL(/\/blogs$/);
}

async function getMobileNumber(page) {
  const mobileLocator = page.locator('p.mb-0').filter({ hasText: '+91' });
  await expect(mobileLocator).toBeVisible();

  const mobileText = (await mobileLocator.textContent()) ?? '';
  return mobileText.replace(/^\s*\+91\s*/, '').replace(/\D/g, '');
}

test('Verify mobile number contains 10 digits', async ({ page }) => {
  await openApplication(page);

  const mobileNumber = await getMobileNumber(page);
  // Expected: 10 digits (currently catches app defect where "+91 123456789" has 9 digits)
  expect(mobileNumber).toHaveLength(10);
});
