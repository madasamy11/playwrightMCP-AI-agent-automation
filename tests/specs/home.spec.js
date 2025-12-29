import { test, expect } from '../fixtures/pages.fixture.js';

test.describe('Home Page Tests', () => {
  test('should load home page successfully', async ({ homePage }) => {
    await homePage.navigateToHome();
    const title = await homePage.getTitle();
    expect(title).toBeTruthy();
  });

  test('should display logo on home page', async ({ homePage }) => {
    await homePage.navigateToHome();
    const isLogoVisible = await homePage.isLogoVisible();
    expect(isLogoVisible).toBeTruthy();
  });

  test('should perform search from home page', async ({ homePage }) => {
    await homePage.navigateToHome();
    await homePage.searchFor('test query');
    // Add assertions based on expected behavior
  });
});
