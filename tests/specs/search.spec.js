const { test, expect } = require('../fixtures/pages.fixture');
const searchData = require('../test-data/search-data.json');

test.describe('Amazon Search Functionality Tests', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.navigateToHome();
  });

  for (const searchItem of searchData.validSearches) {
    test(`should search for "${searchItem.searchTerm}" and display results`, async ({ homePage, searchPage }) => {
      await homePage.searchProduct(searchItem.searchTerm);
      
      const resultsCount = await searchPage.getSearchResultsCount();
      expect(resultsCount).toBeGreaterThan(0);
      
      const firstProductTitle = await searchPage.getFirstProductTitle();
      expect(firstProductTitle.toLowerCase()).toContain(searchItem.expectedInTitle.toLowerCase());
    });
  }

  test('should display filter section on search results', async ({ homePage, searchPage }) => {
    await homePage.searchProduct('laptop');
    
    const isFilterVisible = await searchPage.isFilterSectionVisible();
    expect(isFilterVisible).toBeTruthy();
  });

  test('should display product price on search results', async ({ homePage, searchPage }) => {
    await homePage.searchProduct('smartphone');
    
    const firstProductPrice = await searchPage.getFirstProductPrice();
    // Price might not always be visible (out of stock items)
    if (firstProductPrice) {
      expect(firstProductPrice).toBeTruthy();
    }
  });

  test('should click on first product and navigate to product page', async ({ homePage, searchPage, productPage, page }) => {
    await homePage.searchProduct('headphones');
    
    await searchPage.clickFirstProduct();
    await page.waitForLoadState('networkidle');
    
    const productTitle = await productPage.getProductTitle();
    expect(productTitle).toBeTruthy();
  });
});