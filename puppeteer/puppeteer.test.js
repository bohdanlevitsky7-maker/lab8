const puppeteer = require('puppeteer')

test('Open homepage', async () => {
  const browser = await puppeteer.launch()
  const page = await browser.newPage()

  await page.goto('https://automationexercise.com/')
  const title = await page.title()

  expect(title).toMatch('Automation')

  await browser.close()
})

test('Open products', async () => {
  const browser = await puppeteer.launch()
  const page = await browser.newPage()

  try {
    await page.goto('https://automationexercise.com/')
    await page.click('a[href="/products"]')

    await page.waitForSelector('.features_items')

    expect(page.url()).toContain('products')
  } finally {
    await browser.close()
  }
}, 15000)

test('Products visible', async () => {
  const browser = await puppeteer.launch()
  const page = await browser.newPage()

  await page.goto('https://automationexercise.com/products')

  const element = await page.$('.features_items')
  expect(element).not.toBeNull()

  await browser.close()
})