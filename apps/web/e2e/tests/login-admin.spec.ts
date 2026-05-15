import { test, expect } from '@playwright/test';

test('login observer and admin flows', async ({ page, request }) => {
  // 1. Login as observer
  await page.goto('/login');
  await page.fill('input[placeholder="Name"]', 'Observer E2E');
  await page.fill('input[placeholder="Aadhaar"]', '111122223333');
  await page.locator('#role-select').selectOption('observer');
  await page.click('button:has-text("Login")');
  await page.waitForTimeout(2000);

  // 2. Check observer page loads
  await page.goto('/observer');
  await page.waitForSelector('h2', { timeout: 10000 });
  const heading = await page.locator('h2').first().textContent();
  expect(heading).toContain('Observer');

  // 3. Create politician via API
  const register = await request.post('http://localhost:8000/auth/aadhaar', {
    data: { name: 'Candidate', aadhaar: '999988887777', role: 'politician' },
  });
  expect(register.ok()).toBeTruthy();

  // 4. Login as admin
  await page.goto('/login');
  await page.fill('input[placeholder="Name"]', 'Admin E2E');
  await page.fill('input[placeholder="Aadhaar"]', '555566667777');
  await page.locator('#role-select').selectOption('admin');
  await page.click('button:has-text("Login")');
  await page.waitForTimeout(2000);

  // 5. Check admin page loads
  await page.goto('/admin');
  await page.waitForSelector('h2', { timeout: 10000 });
  const adminHeading = await page.locator('h2').first().textContent();
  expect(adminHeading).toContain('Admin');
});
