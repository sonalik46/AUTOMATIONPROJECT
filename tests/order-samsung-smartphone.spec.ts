import { test, expect } from '@playwright/test';

test('Order a Samsung smartphone with price 10000 on Amazon', async ({ page }) => {
  // Go to Amazon India
  await page.goto('https://www.amazon.in/');

  // Search for Samsung smartphone
  await page.fill('input#twotabsearchtextbox', 'Samsung smartphone');
  await page.click('input#nav-search-submit-button');

  // Wait for results to load
  await page.waitForSelector('span.a-price-whole');

  // Find the first Samsung smartphone with price 10000 (approximate match)
  const products = await page.$$('div.s-main-slot div[data-component-type="s-search-result"]');
  let found = false;
  for (const product of products) {
    const title = await product.$eval('h2 a span', el => el.textContent || '');
    const priceEl = await product.$('span.a-price-whole');
    if (title.toLowerCase().includes('samsung') && priceEl) {
      const priceText = await priceEl.textContent();
      const price = parseInt(priceText?.replace(/[^\d]/g, '') || '0', 10);
      if (price === 10000) {
        // Click the product link
        const link = await product.$('h2 a');
        if (link) {
          await link.click();
          found = true;
          break;
        }
      }
    }
  }

  expect(found).toBeTruthy();

 
  
  

  // Go to cart
  

  // Assert that the cart contains Samsung and price 10000
 
});
