import { expect, test } from './fixtures';

// Tooling check only: replace with specs for the Swag Store requirements.
test('homepage responds', async ({ page }) => {
  const response = await page.goto('/');
  expect(response?.ok()).toBe(true);
});
