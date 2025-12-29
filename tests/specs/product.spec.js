import { test, expect } from '../fixtures/pages.fixture.js';
import productData from '../data/product.data.json' assert { type: 'json' };

test.describe('Product Page Tests', () => {
  test('should display product details', async ({ productPage, page }) => {
    await page.goto(productData.productUrl);
    const title = await productPage.getProductTitle();
    expect(title).toBeTruthy();
  });

  test('should display product image', async ({ productPage, page }) => {
    await page.goto(productData.productUrl);
    const isImageVisible = await productPage.isProductImageVisible();
    expect(isImageVisible).toBeTruthy();
  });

  test('should display product price', async ({ productPage, page }) => {
    await page.goto(productData.productUrl);
    const price = await productPage.getProductPrice();
    expect(price).toBeTruthy();
  });

  test('should add product to cart', async ({ productPage, page }) => {
    await page.goto(productData.productUrl);
    await productPage.addToCart();
    // Add assertions based on expected behavior
  });

  test('should display product description', async ({ productPage, page }) => {
    await page.goto(productData.productUrl);
    const description = await productPage.getProductDescription();
    expect(description).toBeTruthy();
  });
});
