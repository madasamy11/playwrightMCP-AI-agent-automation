const { test, expect } = require('../fixtures/pages.fixture');

test.describe('Amazon Home Page Tests', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.navigateToHome();
  });

  test('should load home page successfully', async ({ homePage }) => {
    const title = await homePage.getTitle();
    expect(title).toContain('Amazon');
  });

  test('should display Amazon logo', async ({ homePage }) => {
    const isLogoVisible = await homePage.isLogoVisible();
    expect(isLogoVisible).toBeTruthy();
  });

  test('should display search box', async ({ homePage }) => {
    const placeholder = await homePage.getSearchBoxPlaceholder();
    expect(placeholder).toBeTruthy();
  });

  test('should display cart icon', async ({ homePage }) => {
    const isCartVisible = await homePage.isCartVisible();
    expect(isCartVisible).toBeTruthy();
  });

  test('should navigate to deals page', async ({ homePage, page }) => {
    await homePage.clickTodaysDeals();
    await page.waitForLoadState('networkidle');
    const url = page.url();
    expect(url).toContain('deals');
  });
});