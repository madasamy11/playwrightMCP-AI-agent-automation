# PlaywrightMCP AI Agent Based Automation

A comprehensive Playwright automation framework for testing Amazon.in with AI agent integration, multi-browser support, and Page Object Model design pattern.

## 🚀 Features

- ✅ **Page Object Model (POM)** - Clean and maintainable test architecture
- ✅ **Fixtures-based Page Management** - Efficient page object handling
- ✅ **Multi-Browser Support** - Test on Chrome, Firefox, Safari, and mobile browsers
- ✅ **JSON Test Data Management** - Externalized test data for easy maintenance
- ✅ **Environment Configuration** - Secure handling of configs and secrets
- ✅ **GitHub Actions CI/CD** - Automated test execution on push/PR
- ✅ **AI-Powered Test Generation** - GitHub Copilot integration for smart test creation
- ✅ **Comprehensive Reporting** - HTML, JSON, and list reporters

## 📁 Project Structure

```
playwrightMCP-AI-agent-automation/
├── .github/
│   ├── workflows/
│   │   └── playwright.yml          # CI/CD workflow
│   └── copilot-instructions.md     # Copilot agent configuration
├── tests/
│   ├── fixtures/
│   │   └── pages.fixture.js        # Page object fixtures
│   ├── pages/
│   │   ├── base.page.js            # Base page class
│   │   ├── home.page.js            # Home page object
│   │   ├── search.page.js          # Search page object
│   │   └── product.page.js         # Product page object
│   ├── specs/
│   │   ├── home.spec.js            # Home page tests
│   │   ├── search.spec.js          # Search tests
│   │   └── product.spec.js         # Product tests
│   └── test-data/
│       ├── search-data.json        # Search test data
│       └── product-data.json       # Product test data
├── .env.example                    # Environment variables template
├── .gitignore                      # Git ignore rules
├── package.json                    # Dependencies
├── playwright.config.js            # Playwright configuration
└── README.md                       # This file
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/madasamy11/playwrightMCP-AI-agent-automation.git
cd playwrightMCP-AI-agent-automation
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install
```

4. Setup environment variables:
```bash
cp .env.example .env
```

Edit `.env` file with your configurations if needed.

## 🧪 Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run tests on specific browser
```bash
npm run test:chrome     # Chrome only
npm run test:firefox    # Firefox only
npm run test:safari     # Safari only
```

### Run tests on all browsers
```bash
npm run test:all
```

### View test report
```bash
npm run report
```

### View trace
```bash
npm run trace
```

## 📊 Test Reports

After test execution, reports are generated in:
- HTML Report: `playwright-report/index.html`
- JSON Report: `test-results/results.json`

## 🔧 Configuration

### Playwright Configuration (`playwright.config.js`)
- **Browsers**: Chromium, Firefox, WebKit, Mobile Chrome, Mobile Safari
- **Base URL**: https://www.amazon.in
- **Retries**: 2 retries in CI, 0 locally
- **Parallel Execution**: Enabled
- **Screenshots**: On failure only
- **Videos**: Retained on failure
- **Traces**: On first retry

### Environment Variables (`.env`)
```env
BASE_URL=https://www.amazon.in
HEADLESS=true
DEFAULT_TIMEOUT=30000
NAVIGATION_TIMEOUT=30000
```

## 🤖 AI-Powered Test Generation

This framework includes GitHub Copilot integration for intelligent test generation:

1. Open any test file in GitHub Copilot Chat
2. Use prompts like:
   - "Generate a test for adding product to cart"
   - "Create a test for user login flow"
   - "Write a test to verify checkout process"

The Copilot agent is configured with framework-specific instructions in `.github/copilot-instructions.md`.

## 📝 Writing Tests

### Example Test Structure

```javascript
const { test, expect } = require('../fixtures/pages.fixture');

test.describe('Feature Tests', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.navigateToHome();
  });

  test('should perform action', async ({ homePage, searchPage }) => {
    await homePage.searchProduct('test');
    const results = await searchPage.getSearchResultsCount();
    expect(results).toBeGreaterThan(0);
  });
});
```

### Using Test Data

```javascript
const testData = require('../test-data/search-data.json');

for (const item of testData.validSearches) {
  test(`should search for ${item.searchTerm}`, async ({ homePage }) => {
    await homePage.searchProduct(item.searchTerm);
    // assertions
  });
}
```

## 🔄 CI/CD with GitHub Actions

The repository includes a GitHub Actions workflow (`.github/workflows/playwright.yml`) that:
- Triggers on push to main and pull requests
- Runs tests on Ubuntu (Chromium only in CI)
- Uploads test reports and traces as artifacts
- Runs on Node.js 18

## 🎯 Test Coverage

Current test scenarios include:
- ✅ Home page verification
- ✅ Product search functionality
- ✅ Search results validation
- ✅ Product page details
- ✅ Filter and sort operations
- ✅ Navigation flows

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Write tests following the POM pattern
4. Ensure all tests pass
5. Submit a pull request

## 📄 License

MIT License

## 👤 Author

**madasamy11**
- GitHub: [@madasamy11](https://github.com/madasamy11)

## 🙏 Acknowledgments

- Playwright Team for the amazing testing framework
- GitHub Copilot for AI-powered development assistance