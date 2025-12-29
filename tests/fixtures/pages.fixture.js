const { test as base } = require('@playwright/test');
const { HomePage } = require('../pages/home.page');
const { SearchPage } = require('../pages/search.page');
const { ProductPage } = require('../pages/product.page');

// Extend base test with page object fixtures
const test = base.extend({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },

  searchPage: async ({ page }, use) => {
    const searchPage = new SearchPage(page);
    await use(searchPage);
  },

  productPage: async ({ page }, use) => {
    const productPage = new ProductPage(page);
    await use(productPage);
  },
});

module.exports = { test };
module.exports.expect = base.expect;