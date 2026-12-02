
import { test, expect } from '@playwright/test';

// Helper Function 1: Open Website
async function openWebsite(page) {
    await page.goto('/');
}

// Helper Function 2: Navigate to About Page
async function navigateToAbout(page) {
    const aboutLink = page.locator('#navbarNav')
        .getByRole('link', { name: 'About', exact: true });

    await expect(aboutLink).toBeVisible();
    await aboutLink.click();

    await expect(page).toHaveURL(/\/about\/?$/);
}

// Helper Function 3: Verify About Page
async function verifyAboutPage(page) {
    await expect(page.locator('a.navbar-brand')).toBeVisible();
}

// Helper Function 4: Click Logo and Return Home
async function clickNavbarBrand(page) {
    await page.locator('a.navbar-brand').click();

    await expect(page).toHaveURL(/\/$/);
}

// Main Test Case
test('TRM_TC56 to TRM_TC57', async ({ page }) => {

    // Step 1: Open website
    await openWebsite(page);

    // Step 2: Navigate to About
    await navigateToAbout(page);

    // Step 3: Verify About page
    await verifyAboutPage(page);

    // Step 4: Click navbar logo
    await clickNavbarBrand(page);

});
