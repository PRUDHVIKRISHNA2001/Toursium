import { test, expect } from '@playwright/test';

test('testing follow', async ({ page }) => {
  await page.goto('/');

  const footer = page.getByRole('contentinfo');
  await footer.scrollIntoViewIfNeeded();

  await expect(footer.getByRole('heading', { name: 'Follow Us' })).toBeVisible();

  for (const platform of ['Instagram', 'Facebook', 'LinkedIn']) {
    const link = footer.getByRole('link', { name: platform });
    await expect(link).toBeVisible();
    await expect(link).toBeEnabled();
  }
});
