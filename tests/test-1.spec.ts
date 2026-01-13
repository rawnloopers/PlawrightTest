import { test, expect } from '@playwright/test';

test('user can log in', async ({ page }) => {
  // Use a full URL if you haven't set baseURL in your config
  await page.goto('https://demo.playwright.dev/todomvc/');

  // Filling in credentials (update selectors to match your actual site)
  await page.fill('input[name="username"]', 'testuser');
  await page.fill('input[name="password"]', 'securepassword');

  // Clicking the submit button
  await page.click('button[type="submit"]');

  // Checking for the Dashboard text in the navigation
  await expect(page.locator('nav')).toContainText('Dashboard');
});