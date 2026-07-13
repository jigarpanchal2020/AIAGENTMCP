import { test, expect } from '@playwright/test';

test('login, add iPhone X to cart, and confirm checkout', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  await page.locator('input[name="username"]').fill('rahulshettyacademy');
  await page.locator('input[name="password"]').fill('Learning@830$3mK2');
  await page.locator('input#terms').check();
  await page.getByRole('button', { name: 'Sign In' }).click();

  await page.waitForURL('**/angularpractice/shop');
  await expect(page).toHaveURL(/angularpractice\/shop/);

  const iphoneCard = page.locator('div.card').filter({ hasText: 'iphone X' }).first();
  await expect(iphoneCard).toContainText('iphone X');
  await iphoneCard.getByRole('button', { name: /Add/i }).click();

  await expect(page.getByText('Checkout ( 1 )')).toBeVisible();
  await page.getByText('Checkout ( 1 )').click();

  await expect(page.getByText('Product Quantity')).toBeVisible();
  await expect(page.getByText('Continue Shopping')).toBeVisible();
  await expect(page.getByText('Checkout')).toBeVisible();
  await expect(page.locator('body')).toContainText('iphone X');
  await expect(page.locator('body')).toContainText('Status: In Stock');
});
