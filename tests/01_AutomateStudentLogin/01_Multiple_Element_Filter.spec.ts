import { test, expect } from '@playwright/test';

test('Multiple Element Filter', async ({ page }) => {
  await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter');

  let Email_Address = page.locator("#email");
  await Email_Address.fill("csstest@gmail.com");

  let Password = page.locator("#password");
  await Password.fill("123");

 const loginButton = page.locator('button[type="submit"]');
 await loginButton.click();

  await page.pause();
});
