import { test, expect } from '@playwright/test';

test('TRM_TC31 to TRM_TC39', async ({ page }) => {
  await page.goto('/');

  const navbar = page.locator('#navbarNav');
  await expect(navbar.locator('a.nav-link.active')).toBeVisible();
  await navbar.locator('a.nav-link.active').click();

  // Navigate to Blogs page and verify all 3 blog card images open blog details
  await navbar.getByRole('link', { name: 'Blogs' }).click();
  await expect(page).toHaveURL(/\/blogs$/);

  const cardImages = page.locator('img.card-img-top');
  await expect(cardImages).toHaveCount(3);

  for (let i = 0; i < 3; i++) {
    await expect(cardImages.nth(i)).toBeVisible();
    await cardImages.nth(i).click();
    await expect(page).toHaveURL(/\/blogs\/.+/);
    await page.goBack();
    await expect(page).toHaveURL(/\/blogs$/);
  }

  // Verify remaining primary navigation links
  await navbar.getByRole('link', { name: 'About' }).click();
  await expect(page).toHaveURL(/\/about$/);

  await navbar.getByRole('link', { name: 'Best Places' }).click();
  await expect(page).toHaveURL(/\/best-places$/);
});
