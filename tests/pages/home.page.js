import { BasePage } from './base.page.js';

export class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.searchInput = 'input[name="q"]';
    this.searchButton = 'button[type="submit"]';
    this.logo = '.logo';
  }

  async navigateToHome() {
    await this.navigate('https://example.com');
  }

  async searchFor(query) {
    await this.fill(this.searchInput, query);
    await this.click(this.searchButton);
  }

  async isLogoVisible() {
    return await this.isVisible(this.logo);
  }
}
