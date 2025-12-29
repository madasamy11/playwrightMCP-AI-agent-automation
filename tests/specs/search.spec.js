import { test, expect } from '../fixtures/pages.fixture.js';
import testData from '../data/search.data.json' assert { type: 'json' };

test.describe('Search Page Tests', () => {
  test('should display search results', async ({ homePage, searchPage }) => {
    await homePage.navigateToHome();
    await homePage.searchFor(testData.searchQuery);
    const resultsCount = await searchPage.getResultsCount();
    expect(resultsCount).toBeGreaterThan(0);
  });

  test('should click on search result', async ({ homePage, searchPage }) => {
    await homePage.navigateToHome();
    await homePage.searchFor(testData.searchQuery);
    await searchPage.clickResult(0);
    // Add assertions based on expected behavior
  });

  test('should handle no results', async ({ homePage, searchPage }) => {
    await homePage.navigateToHome();
    await homePage.searchFor(testData.invalidQuery);
    const hasNoResults = await searchPage.hasNoResults();
    expect(hasNoResults).toBeTruthy();
  });
});
