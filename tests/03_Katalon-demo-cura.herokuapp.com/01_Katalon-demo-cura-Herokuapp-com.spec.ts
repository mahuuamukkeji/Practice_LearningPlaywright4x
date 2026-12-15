import { test, expect } from '@playwright/test';

test('Katalon Demo Cura Herokuapp.com', async ({ page }) => {

    // 1. Open URL
    await page.goto('https://katalon-demo-cura.herokuapp.com/', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });

    // 2. Click Make Appointment
    await page.getByRole('link', { name: 'Make Appointment' }).click();

    // 3. Fill Login Form
    await page.locator('#txt-username').fill('John Doe');
    await page.locator('#txt-password').fill('ThisIsNotAPassword');

    // 4. Click Login
    await page.locator('#btn-login').click();

    // 5. Verify Make Appointment heading on new page
    await expect(page.getByRole('heading', { name: 'Make Appointment' })).toBeVisible();

    console.log('Make Appointment page is visible.');

    // 6. Pause execution
    await page.pause();

});