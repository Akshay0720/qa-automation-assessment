const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const DashboardPage = require('../pages/DashboardPage');
const employeeData = require('../test-data/employeeData.json');

test('Validate Login and Logout', async ({ page }) => {
  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);

  await login.goto();
  await login.login('Admin', 'admin123');
  await expect(page).toHaveURL(/dashboard/);
  await dashboard.logout();
  await expect(page).toHaveURL(/login/);
});

test('Invalid Login', async ({ page }) => {
  const login = new LoginPage(page);

  await login.goto();
  await login.login(employeeData.invalidLogin.username, employeeData.invalidLogin.password);
  await expect(page.locator('text=Invalid credentials')).toBeVisible();
});