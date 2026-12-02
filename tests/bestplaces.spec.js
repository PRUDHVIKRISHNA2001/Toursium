
import { test, expect } from '@playwright/test';

// Helper Function 1: Open Website
async function openWebsite(page) {
    await page.goto('/');
}

// Helper Function 2: Navigate to Best Places
async function navigateToBestPlaces(page) {
    const bestPlacesLink = page.locator('#navbarNav')
        .getByRole('link', { name: 'Best Places' });

    await expect(bestPlacesLink).toBeVisible();
    await bestPlacesLink.click();

    await expect(page).toHaveURL(/\/best-places\/?$/);
}

// Helper Function 3: Verify Best Places Heading
async function verifyHeading(page) {
    await expect(
        page.getByRole('heading', { name: 'Best Places to Visit' })
    ).toBeVisible();
}

// Helper Function 4: Verify Place Cards
async function verifyPlaceCards(page) {
    const cardTitles = page.locator('h5.card-title.text-truncate');

    await expect(cardTitles).toHaveCount(6);

    for (let i = 0; i < 6; i++) {
        await expect(cardTitles.nth(i)).toBeVisible();
        await expect(cardTitles.nth(i)).not.toBeEmpty();
    }
}

// Main Test Case
test('TRM_TC23 to TRM_TC30', async ({ page }) => {

    // Step 1: Open website
    await openWebsite(page);

    // Step 2: Navigate to Best Places
    await navigateToBestPlaces(page);

    // Step 3: Verify heading
    await verifyHeading(page);

    // Step 4: Verify place cards
    await verifyPlaceCards(page);

});
