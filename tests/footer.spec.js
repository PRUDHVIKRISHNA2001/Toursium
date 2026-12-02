import { test, expect } from '@playwright/test';

test('Verify footer contact details and copyright', async ({ page }) => {
  await page.goto('/');

  const footer = page.getByRole('contentinfo');
  await footer.scrollIntoViewIfNeeded();
  await expect(footer).toBeVisible();

  const footerParagraphs = footer.locator('p.mb-0');
  await expect(footerParagraphs).toHaveCount(3);

  for (let i = 0; i < 3; i++) {
    await expect(footerParagraphs.nth(i)).toBeVisible();
    await expect(footerParagraphs.nth(i)).not.toBeEmpty();
  }

  await expect(footer).toContainText('All rights reserved');
});
