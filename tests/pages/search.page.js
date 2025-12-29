const { BasePage } = require('./base.page');

class SearchPage extends BasePage {
  constructor(page) {
    super(page);
    
    // Locators
    this.searchResults = '[data-component-type="s-search-result"]';
    this.firstProduct = '[data-component-type="s-search-result"]:first-child';
    this.productTitle = 'h2 a span';
    this.productPrice = '.a-price-whole';
    this.productImage = '.s-image';
    this.filterSection = '#s-refinements';
    this.sortDropdown = '#s-result-sort-select';
    this.noResultsMessage = '.s-no-results-search-feedback';
  }

  async getSearchResultsCount() {
    await this.waitForSelector(this.searchResults);
    const results = await this.page.$$(this.searchResults);
    return results.length;
  }

  async clickFirstProduct() {
    await this.waitForSelector(this.firstProduct);
    await this.click(`${this.firstProduct} ${this.productTitle}`);
  }

  async getFirstProductTitle() {
    await this.waitForSelector(this.firstProduct);
    return await this.getText(`${this.firstProduct} ${this.productTitle}`);
  }

  async getFirstProductPrice() {
    try {
      await this.waitForSelector(`${this.firstProduct} ${this.productPrice}`, { timeout: 5000 });
      return await this.getText(`${this.firstProduct} ${this.productPrice}`);
    } catch {
      return null; // Product might not have price displayed
    }
  }

  async isFilterSectionVisible() {
    return await this.isVisible(this.filterSection);
  }

  async sortBy(option) {
    await this.page.selectOption(this.sortDropdown, option);
  }

  async hasNoResults() {
    return await this.isVisible(this.noResultsMessage);
  }
}

module.exports = { SearchPage };