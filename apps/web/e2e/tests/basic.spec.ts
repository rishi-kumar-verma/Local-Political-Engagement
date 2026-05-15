import { test, expect } from '@playwright/test';

test('basic login page loads', async ({ page }) => {
  await page.goto('/login');
  
  // Check that form elements exist
  const nameInput = page.locator('input[placeholder="Name"]');
  const aadhaarInput = page.locator('input[placeholder="Aadhaar"]');
  const selectRole = page.locator('#role-select');
  const loginButton = page.locator('button:has-text("Login")');
  
  await expect(nameInput).toBeVisible();
  await expect(aadhaarInput).toBeVisible();
  await expect(selectRole).toBeVisible();
  await expect(loginButton).toBeVisible();
  
  // Fill form
  await nameInput.fill('Test User');
  await aadhaarInput.fill('123456789012');
  await selectRole.selectOption('observer');
  
  // Check values were set
  await expect(nameInput).toHaveValue('Test User');
  await expect(aadhaarInput).toHaveValue('123456789012');
  await expect(selectRole).toHaveValue('observer');
});
