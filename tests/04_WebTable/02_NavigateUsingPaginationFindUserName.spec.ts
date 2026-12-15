import { test, expect, Page, Locator } from '@playwright/test';

// Searches page-by-page until the employee row is found
async function findEmployeeRow(page: Page, employeeName: string): Promise<Locator> {
  while (true) {
    const row = page.locator('#employees-tbody tr', { hasText: employeeName });

    // 1. Check if the employee is on the current page
    if ((await row.count()) > 0) {
      return row;
    }

    // 2. If not found, check the Next button
    const nextButton = page.getByTestId('next-page');

    // 3. Stop if we reached the last page
    if (await nextButton.isDisabled()) {
      throw new Error(`Employee "${employeeName}" was not found on any page.`);
    }

    // 4. Move to the next page and repeat
    await nextButton.click();
  }
}

test('Dynamically find Luca Greco across pages and print Role and Email', async ({ page }) => {
  await page.goto('https://app.thetestingacademy.com/playwright/tables/webtable', {
    waitUntil: 'domcontentloaded',
  });

  // No page number hardcoded—searches automatically starting from Page 1
  const employeeRow = await findEmployeeRow(page, 'Luca Greco');
  await expect(employeeRow).toBeVisible();

  const role = await employeeRow.locator('td[data-col="role"]').innerText();
  const email = await employeeRow.locator('td[data-col="email"]').innerText();


  console.log(`Role: ${role}`);
  console.log(`Email: ${email}`);

  await page.pause();
});