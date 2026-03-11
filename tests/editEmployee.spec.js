const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

test('Edit Employee Details', async ({ page }) => {
  const login = new LoginPage(page);

  await login.goto();
  await login.login('Admin', 'admin123');

  await page.locator('text=PIM').click();
  await page.locator('text=Edit').first().click();
  await page.locator('input[name="middleName"]').fill('David');
  await page.locator('button:has-text("Save")').click();

  await expect(page.locator('text=Successfully Updated')).toBeVisible();
});