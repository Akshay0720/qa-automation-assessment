const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

test('Delete Employee', async ({ page }) => {
  const login = new LoginPage(page);

  await login.goto();
  await login.login('Admin', 'admin123');

  await page.locator('text=PIM').click();
  await page.locator('input[type="checkbox"]').nth(1).check();
  await page.locator('button:has-text("Delete")').click();
  await page.locator('button:has-text("Yes, Delete")').click();

  await expect(page.locator('text=Successfully Deleted')).toBeVisible();
});