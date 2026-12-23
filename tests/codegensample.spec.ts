import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://qa-practice.netlify.app/register');
  await page.getByRole('heading', { name: 'Register Form' }).click();
  await expect(page.getByRole('heading', { name: 'Register Form' })).toBeVisible();
  await page.getByRole('textbox', { name: 'First Name' }).fill('vijaya');
  await page.getByRole('textbox', { name: 'Last Name Phone number Country' }).fill('lakshmi');
  await page.getByRole('textbox', { name: 'Enter phone number' }).fill('9885195119');
  await page.locator('#countries_dropdown_menu').selectOption('India');
  await page.getByRole('textbox', { name: 'Enter email' }).fill('vijayakvb@gbcjsnc');
  await page.getByRole('textbox', { name: 'Password' }).fill('Vija25678997');
  await page.getByRole('checkbox', { name: 'I agree with the terms and' }).check();
  await page.getByRole('button', { name: 'Register' }).click();
  await expect(page.getByText('The account has been')).toBeVisible();
});
