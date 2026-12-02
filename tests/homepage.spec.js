import { test, expect } from '@playwright/test';

async function clickSlide(page, slideNumber) {
  const slideButton = page.getByRole('button', { name: `Slide ${slideNumber}` });
  await expect(slideButton).toBeVisible();
  await slideButton.click();
}

async function verifyBanner(page, slideNumber) {
  const image = page.locator(
    `(//img[@class='d-block w-100 banner-image'])[${slideNumber}]`
  );
  await expect(image).toBeVisible();
}

test('TRM_TC01 to TRM_TC15', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/$/);

  for (let slide = 1; slide <= 3; slide++) {
    await clickSlide(page, slide);
    await verifyBanner(page, slide);
  }
});
