const { BasePage } = require('./base.page');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    
    // Locators
    this.searchBox = '#twotabsearchtextbox';
    this.searchButton = '#nav-search-submit-button';
    this.logo = '#nav-logo-sprites';
    this.deliveryLocation = '#nav-global-location-slot';
    this.accountList = '#nav-link-accountList';
    this.cart = '#nav-cart';
    this.todaysDeals = "[href='/deals?ref_=nav_cs_gb']";
  }

  async navigateToHome() {
    await this.navigate('/');
  }

  async searchProduct(searchTerm) {
    await this.fill(this.searchBox, searchTerm);
    await this.click(this.searchButton);
  }

  async isLogoVisible() {
    return await this.isVisible(this.logo);
  }

  async clickTodaysDeals() {
    await this.click(this.todaysDeals);
  }

  async getSearchBoxPlaceholder() {
    return await this.page.getAttribute(this.searchBox, 'placeholder');
  }

  async isCartVisible() {
    return await this.isVisible(this.cart);
  }
}

module.exports = { HomePage };