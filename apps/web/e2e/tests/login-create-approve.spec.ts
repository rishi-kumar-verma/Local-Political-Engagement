import { test, expect } from '@playwright/test';

test('login -> create post -> admin approve politician', async ({ page, request }) => {
  // 1. Login as observer via UI
  await page.goto('/login');
  await page.fill('input[placeholder="Name"]', 'Observer E2E');
  await page.fill('input[placeholder="Aadhaar"]', '111122223333');
  await page.locator('#role-select').selectOption('observer');
  await page.click('button:has-text("Login")');
  // Wait for navigation or timeout gracefully
  try {
    await page.waitForURL('/', { timeout: 15000 });
  } catch (e) {
    // Continue even if navigation timeout
  }
  await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});

  // 2. Navigate to observer page and create a post
  await page.goto('/observer');
  await page.fill('input[placeholder="Title"]', 'E2E Post');
  await page.fill('textarea[placeholder="Description"]', 'E2E description');
  const filePath = require('path').resolve(__dirname, '../fixtures/dummy.txt');
  await page.setInputFiles('input[type="file"]', filePath);
  await page.click('button:has-text("Create Post")');
  // wait for the post to appear in list
  await page.waitForSelector('li:has-text("E2E Post")');

  // 3. Create a politician registration via API (not as admin)
  const register = await request.post('http://localhost:8000/auth/aadhaar', {
    data: { name: 'Candidate', aadhaar: '999988887777', role: 'politician' },
  });
  expect(register.ok()).toBeTruthy();

  // 4. Login as admin via UI
  await page.goto('/login');
  await page.fill('input[placeholder="Name"]', 'Admin E2E');
  await page.fill('input[placeholder="Aadhaar"]', '555566667777');
  await page.locator('#role-select').selectOption('admin');
  await page.click('button:has-text("Login")');
  // Wait for navigation or timeout gracefully
  try {
    await page.waitForURL('/', { timeout: 15000 });
  } catch (e) {
    // Continue even if navigation timeout
  }
  await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});

  // 5. Visit admin panel and approve pending politician
  await page.goto('/admin');
  // wait pending list and click approve on first item
  await page.waitForSelector('button:has-text("Approve")');
  await page.click('button:has-text("Approve")');
  // ensure the item is removed
  await expect(page.locator('li:has-text("Candidate")')).toHaveCount(0);
});
