import { test, expect } from '@playwright/test';

test('One Hr Employee Login', async ({ page }) => {
  await page.goto('https://nforce-one-hr-git-dev-nforce-one.vercel.app/login');
//pushing 
  await page.getByPlaceholder('you@nforceone.com').fill('srinivas.kongara@nforceone.com');

  await page.getByPlaceholder('••••••••••').fill('Test@12345');
  await page.getByRole('button', { name: 'Sign in '}).click();
  // pushing to main and testing the code

  await expect(page).toHaveURL('https://nforce-one-hr-git-dev-nforce-one.vercel.app/dashboard');


});
