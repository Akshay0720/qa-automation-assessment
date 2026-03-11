const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const EmployeeListPage = require('../pages/EmployeeListPage');

test('Verify Employee using search', async ({ page }) => {
  const login = new LoginPage(page);
  const employeeList = new EmployeeListPage(page);

  await login.goto();
  await login.login('Admin', 'admin123');

  await employeeList.searchEmployee('John');
  await expect(page.locator('text=John')).toBeVisible();
});