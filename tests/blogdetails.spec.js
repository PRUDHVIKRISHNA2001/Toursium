import { test, expect } from '@playwright/test';

async function openHomePage(page) {
  await page.goto('/');
  await expect(page).toHaveURL(/\/$/);
}

async function clickBlogs(page) {
  await page.locator('#navbarNav').getByRole('link', { name: 'Blogs' }).click();
  await expect(page).toHaveURL(/\/blogs$/);
}

async function verifyBlogTitles(page) {
  const titles = page.locator('h5.card-title');
  await expect(titles).toHaveCount(3);

  for (let i = 0; i < 3; i++) {
    await expect(titles.nth(i)).toBeVisible();
    await expect(titles.nth(i)).not.toBeEmpty();
  }
}

test('TRM_TC32 to TRM_TC40', async ({ page }) => {
  await openHomePage(page);
  await clickBlogs(page);
  await verifyBlogTitles(page);
});
