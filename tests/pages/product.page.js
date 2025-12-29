const { BasePage } = require('./base.page');

class ProductPage extends BasePage {
  constructor(page) {
    super(page);
    
    // Locators
    this.productTitle = '#productTitle';
    this.productPrice = '.a-price-whole';
    this.addToCartButton = '#add-to-cart-button';
    this.buyNowButton = '#buy-now-button';
    this.productDescription = '#feature-bullets';
    this.productImages = '#imgTagWrapperId img';
    this.customerReviews = '#acrPopover';
    this.availabilityMessage = '#availability';
  }

  async getProductTitle() {
    await this.waitForSelector(this.productTitle);
    return await this.getText(this.productTitle);
  }

  async getProductPrice() {
    try {
      await this.waitForSelector(this.productPrice, { timeout: 5000 });
      return await this.getText(this.productPrice);
    } catch {
      return null;
    }
  }

  async isAddToCartVisible() {
    return await this.isVisible(this.addToCartButton);
  }

  async isBuyNowVisible() {
    return await this.isVisible(this.buyNowButton);
  }

  async clickAddToCart() {
    await this.click(this.addToCartButton);
  }

  async getProductDescription() {
    try {
      await this.waitForSelector(this.productDescription, { timeout: 5000 });
      return await this.getText(this.productDescription);
    } catch {
      return null;
    }
  }

  async isProductImageVisible() {
    return await this.isVisible(this.productImages);
  }

  async getAvailability() {
    try {
      await this.waitForSelector(this.availabilityMessage, { timeout: 5000 });
      return await this.getText(this.availabilityMessage);
    } catch {
      return 'Availability not found';
    }
  }
}

module.exports = { ProductPage };