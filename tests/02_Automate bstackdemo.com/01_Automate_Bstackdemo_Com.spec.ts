import { test, expect } from '@playwright/test';

test("Automate bstackdemo.com", async ({ page }) => {

  // 1. Navigate to URL
  await page.goto("https://bstackdemo.com/signin", {
    waitUntil: "domcontentloaded"
  });

  await page.screenshot({ path: "screenshotsBS/01-login-page.png" });

  // 2. Select Username
  await page.locator("div.css-tlfecz-indicatorContainer").first().click();
  await page.getByText("demouser", { exact: true }).click();

  //await page.screenshot({ path: "screenshotsBS/02-username-selected.png" });

  // 3. Select Password
  await page.locator("div.css-1hwfws3").nth(1).click();
  await page.getByText("testingisfun99", { exact: true }).click();

  //await page.screenshot({ path: "screenshotsBS/03-password-selected.png" });

  // 4. Click Login
  await page.getByRole("button", { name: "Log In" }).click();

  //await page.screenshot({ path: "screenshotsBS/04-home-page.png" });

  // 5. Add 3rd product to cart
  await page.locator("div.shelf-item__buy-btn").nth(2).click();

  await page.screenshot({ path: "screenshotsBS/05-product-added.png" });

  // 6. Click Checkout
  await page.locator('.buy-btn').click();

 // await page.screenshot({ path: "screenshotsBS/06-checkout-page.png" });

  // 7. Fill Shipping Details
  await page.locator("input#lastNameInput").fill("Healing");

  await page.locator("input#firstNameInput").fill("Reiki");

  await page.locator('xpath=//input[@id="addressLine1Input"]').fill("123 Main Street");

  await page.locator('//input[@id="provinceInput"]').fill("West Bengal");

  await page.locator("input#postCodeInput").fill("700001");

  //await page.screenshot({ path: "screenshotsBS/07-shipping-details.png" });

  // 8. Submit Shipping Details
  await page.locator('//button[@id="checkout-shipping-continue"]').click();

  // 9. Verify successful order placement
  await expect(page.locator("text=Your Order has been successfully placed")).toBeVisible();

  await page.screenshot({ path: "screenshotsBS/08-order-success.png" });

  // 10. Pause execution
  await page.pause();

});