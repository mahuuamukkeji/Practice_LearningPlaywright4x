import { test, expect, Page } from '@playwright/test';

// Dynamic function to select any employee by username
async function selectEmployeeDirectorryCheckbox(page: Page, userName: string) {
  const row = page.getByRole('row', { name: userName });
  const checkbox = row.getByRole('checkbox');
  
  await checkbox.check();
  await expect(checkbox).toBeChecked();
}

test('Dynamically select an employee checkbox in the Web Table', async ({ page }) => {
  await page.goto('https://app.thetestingacademy.com/playwright/webtable');

  // Change this variable to test any employee (works with Full Name or Username)
  const targetEmployee = 'Kabir Khan'; 

  await selectEmployeeDirectorryCheckbox(page, targetEmployee);

  // Dynamically verify the footer updates to reflect the selection
  await expect(page.getByText('1 selected')).toBeVisible();

  await page.pause();
});