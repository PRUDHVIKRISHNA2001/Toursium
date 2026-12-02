import { test, expect } from '@playwright/test';

test('TRM_TC44 to TRM_TC055', async ({ page }) => {
  const pageErrors = [];
  page.on('pageerror', (err) => pageErrors.push(err.message));

  await page.goto('/');

  // Open booking form
  const bookButton = page.getByRole('button', { name: 'Book Now' });
  await expect(bookButton).toBeVisible();
  await bookButton.click();

  // Fill booking details
  const nameInput = page.locator('#name');
  const emailInput = page.locator('#email');
  const addressInput = page.locator('#address');

  await expect(nameInput).toBeVisible();
  await nameInput.fill('Prudvikrishna');
  await expect(nameInput).toHaveValue('Prudvikrishna');

  await emailInput.fill('bprudhvikrishna123@gmail.com');
  await expect(emailInput).toHaveValue('bprudhvikrishna123@gmail.com');

  await addressInput.fill('sindhanur');
  await expect(addressInput).toHaveValue('sindhanur');

  // Submit booking
  const submitButton = page.locator('button.btn.btn-success');
  await expect(submitButton).toBeVisible();
  await expect(submitButton).toBeEnabled();
  await submitButton.click();

  expect(pageErrors).toEqual([]);
});
