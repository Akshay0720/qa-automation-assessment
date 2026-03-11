const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const PIMPage = require('../pages/PIMPage');
const employeeData = require('../test-data/employeeData.json');
const log = require('../utils/logger');

test('Create Employee', async ({ page }) => {
  const login = new LoginPage(page);
  const pim = new PIMPage(page);

  await login.goto();
  await login.login('Admin', 'admin123');
  log("Logged in successfully");

  await pim.createEmployee(
    employeeData.employee.firstName,
    employeeData.employee.middleName,
    employeeData.employee.lastName
  );
  log("Employee created successfully");

  await expect(page.locator('text=Successfully Saved')).toBeVisible();
});