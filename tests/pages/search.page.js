import { BasePage } from './base.page.js';

export class SearchPage extends BasePage {
  constructor(page) {
    super(page);
    this.searchResults = '.search-results';
    this.resultItem = '.result-item';
    this.noResults = '.no-results';
  }

  async getResultsCount() {
    const results = await this.page.$$(this.resultItem);
    return results.length;
  }

  async getResultTitle(index) {
    const results = await this.page.$$(this.resultItem);
    if (results[index]) {
      return await results[index].textContent();
    }
    return null;
  }

  async clickResult(index) {
    const results = await this.page.$$(this.resultItem);
    if (results[index]) {
      await results[index].click();
    }
  }

  async hasNoResults() {
    return await this.isVisible(this.noResults);
  }
}
