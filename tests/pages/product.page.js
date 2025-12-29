import { BasePage } from './base.page.js';

export class ProductPage extends BasePage {
  constructor(page) {
    super(page);
    this.productTitle = '.product-title';
    this.productPrice = '.product-price';
    this.addToCartButton = '#add-to-cart';
    this.productImage = '.product-image';
    this.productDescription = '.product-description';
  }

  async getProductTitle() {
    return await this.getText(this.productTitle);
  }

  async getProductPrice() {
    return await this.getText(this.productPrice);
  }

  async addToCart() {
    await this.click(this.addToCartButton);
  }

  async isProductImageVisible() {
    return await this.isVisible(this.productImage);
  }

  async getProductDescription() {
    return await this.getText(this.productDescription);
  }
}
