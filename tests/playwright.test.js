const { test, expect } = require('@playwright/test')

test('Open homepage', async ({ page }) => {
  await page.goto('https://automationexercise.com/')
  await expect(page).toHaveTitle(/Automation/)
})

test('Open products', async ({ page }) => {
  await page.goto('https://automationexercise.com/')
  await page.click('a[href="/products"]')
  await expect(page).toHaveURL(/products/)
})

test('Products visible', async ({ page }) => {
  await page.goto('https://automationexercise.com/products')
  await expect(page.locator('.features_items')).toBeVisible()
})