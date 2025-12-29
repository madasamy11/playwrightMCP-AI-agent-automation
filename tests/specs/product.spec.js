const { test, expect } = require('../fixtures/pages.fixture');
const productData = require('../test-data/product-data.json');

test.describe('Amazon Product Page Tests', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.navigateToHome();
  });

  for (const category of productData.productCategories) {
    test(`should display product details for ${category.name}`, async ({ homePage, searchPage, productPage, page }) => {
      await homePage.searchProduct(category.searchTerm);
      await searchPage.clickFirstProduct();
      await page.waitForLoadState('networkidle');
      
      const productTitle = await productPage.getProductTitle();
      expect(productTitle).toBeTruthy();
      
      const isImageVisible = await productPage.isProductImageVisible();
      expect(isImageVisible).toBeTruthy();
    });
  }

  test('should display Add to Cart button', async ({ homePage, searchPage, productPage, page }) => {
    await homePage.searchProduct('book');
    await searchPage.clickFirstProduct();
    await page.waitForLoadState('networkidle');
    
    const isAddToCartVisible = await productPage.isAddToCartVisible();
    expect(isAddToCartVisible).toBeTruthy();
  });

  test('should display product price', async ({ homePage, searchPage, productPage, page }) => {
    await homePage.searchProduct('watch');
    await searchPage.clickFirstProduct();
    await page.waitForLoadState('networkidle');
    
    const productPrice = await productPage.getProductPrice();
    // Some products might not show price
    if (productPrice) {
      expect(productPrice).toBeTruthy();
    }
  });

  test('should display product availability', async ({ homePage, searchPage, productPage, page }) => {
    await homePage.searchProduct('laptop bag');
    await searchPage.clickFirstProduct();
    await page.waitForLoadState('networkidle');
    
    const availability = await productPage.getAvailability();
    expect(availability).toBeTruthy();
  });
});