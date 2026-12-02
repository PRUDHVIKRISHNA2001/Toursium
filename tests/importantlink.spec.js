import { test, expect } from '@playwright/test';

const navLinks = [
  { name: 'Home', urlPattern: /\/$/ },
  { name: 'About', urlPattern: /\/about$/ },
  { name: 'Best Places', urlPattern: /\/best-places$/ },
  { name: 'Blogs', urlPattern: /\/blogs$/ },
];

test('TRM_TC162 to TRM_TC68', async ({ page }) => {
  await page.goto('/');

  // Verify primary navbar links
  for (const { name, urlPattern } of navLinks) {
    await page.locator('#navbarNav').getByRole('link', { name }).click();
    await expect(page).toHaveURL(urlPattern);
  }

  // Verify footer "Important Links"
  const footer = page.getByRole('contentinfo');
  const importantLinks = footer.locator('a.text-dark.text-decoration-none');
  await expect(importantLinks).toHaveCount(navLinks.length);

  for (const { name, urlPattern } of navLinks) {
    const link = footer.getByRole('link', { name });
    await link.scrollIntoViewIfNeeded();
    await expect(link).toBeVisible();
    await link.click();
    await expect(page).toHaveURL(urlPattern);
  }
});
