# 🎭 Playwright BDD Test Automation Framework

[![Playwright](https://img.shields.io/badge/Playwright-1.42+-green.svg)](https://playwright.dev/)
[![Cucumber](https://img.shields.io/badge/Cucumber-10.3+-orange.svg)](https://cucumber.io/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-blue.svg)](https://nodejs.org/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow.svg)](https://www.javascript.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running Tests](#running-tests)
- [Project Structure](#project-structure)
- [Writing Tests](#writing-tests)
- [Reports](#reports)
- [Best Practices](#best-practices)
- [Contributing](#contributing)

## 🌟 Overview

Modern, scalable test automation framework built with **Playwright** and **Cucumber BDD**, implementing industry best practices for maintainable and reliable end-to-end testing. This framework provides a solid foundation for testing web applications across multiple browsers with human-readable test scenarios.

## ✨ Features

### Core Capabilities
- 🎭 **Multi-Browser Support** - Chrome, Firefox, and WebKit (Safari)
- 🥒 **BDD with Cucumber** - Gherkin syntax for readable test scenarios
- 📊 **Comprehensive Reporting** - HTML, JSON, JUnit, and Allure reports
- 🔄 **Parallel Execution** - Run tests concurrently for faster feedback
- 📸 **Auto Screenshots** - Capture screenshots on test failures
- 🎥 **Video Recording** - Record test execution when needed
- 🪝 **Custom Hooks** - Before/After test lifecycle management
- 🌍 **Environment Management** - Support for multiple environments
- 📝 **Smart Logging** - Winston-based logging system
- 🎯 **Page Object Model** - Maintainable and reusable page abstractions

### Advanced Features
- ⚙️ **Cross-env Support** - Environment variables work on all platforms
- 🔍 **ESLint & Prettier** - Code quality and formatting
- 🔄 **Retry Mechanism** - Automatic retry for flaky tests
- 📦 **Modular Architecture** - Organized, scalable project structure
- 🚀 **CI/CD Ready** - Easy integration with CI/CD pipelines

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **Playwright** | 1.42+ | Browser automation |
| **Cucumber** | 10.3+ | BDD test framework |
| **Node.js** | 18+ | JavaScript runtime |
| **Winston** | 3.12+ | Logging library |
| **Allure** | 2.27+ | Advanced reporting |
| **ESLint** | 8.57+ | Code quality |
| **Prettier** | 3.2+ | Code formatting |

## 📋 Prerequisites

Ensure you have the following installed on your system:

- **Node.js** (v18.0.0 or higher)
- **npm** (v9.0.0 or higher)
- **Git**

Verify installations:
```bash
node --version
npm --version
git --version
```

## 🚀 Installation

### 1. Clone the Repository
```bash
git clone https://github.com/Ankits3858/playwright-bdd-framework.git
cd playwright-bdd-framework
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Install Playwright Browsers
```bash
npx playwright install
```

### 4. Configure Environment
```bash
# Copy example environment file
cp .env.example .env

# Update .env with your credentials and URLs
```

## ⚙️ Configuration

### Environment Variables (.env)
```env
# Environment
ENVIRONMENT=staging
HEADLESS=false
BROWSER=chromium

# URLs
BASE_URL=https://example.com
STAGING_URL=https://staging.example.com
PRODUCTION_URL=https://app.example.com

# Test User Credentials
TEST_USER_EMAIL=test@example.com
TEST_USER_PASSWORD=password123

# Test Configuration
TIMEOUT=60000
RETRIES=1
PARALLEL_WORKERS=4

# Logging
LOG_LEVEL=info

# Recording
RECORD_VIDEO=false
```

### Playwright Configuration
Configuration is managed in `playwright.config.js`:
- Browser settings (Chromium, Firefox, WebKit)
- Timeout configurations
- Retry logic
- Screenshot/video settings
- Base URL management

### Cucumber Configuration
Configuration is managed in `cucumber.config.js`:
- Feature file paths
- Step definition paths
- Report formats
- Parallel execution settings

## 🎯 Running Tests

### Run All Tests
```bash
npm test
```

### Browser-Specific Tests
```bash
# Chrome/Chromium
npm run test:chrome

# Firefox
npm run test:firefox

# WebKit (Safari)
npm run test:webkit
```

### Tag-Based Execution
```bash
# Run smoke tests only
npm run test:smoke

# Run regression tests
npm run test:regression

# Run specific tags
npm test -- --tags "@login"
npm test -- --tags "@smoke and @login"
npm test -- --tags "not @wip"
```

### Environment-Specific Tests
```bash
# Staging environment
npm run test:staging

# Production environment
npm run test:prod
```

### Headless/Headed Mode
```bash
# Headless mode (faster, for CI/CD)
HEADLESS=true npm test

# Headed mode (see browser, for debugging)
HEADLESS=false npm test
```

## 📊 Reports

### Generate HTML Report
```bash
npm run report
```
Report will be available at: `reports/cucumber-report.html`

### Generate Allure Report
```bash
# Generate and open Allure report
npm run report:allure

# Generate Allure report only
npm run allure:generate
```

### Available Report Formats
- **HTML** - Interactive Cucumber HTML report
- **JSON** - Raw test data for custom processing
- **JUnit** - XML format for CI/CD integration
- **Allure** - Rich, interactive reporting with trends

## 📁 Project Structure

```
playwright-bdd-framework/
├── config/                      # Configuration files
│   └── config-manager.js       # Environment configuration manager
├── features/                    # Cucumber feature files
│   ├── login.feature           # Login scenarios
│   ├── dashboard.feature       # Dashboard scenarios
│   └── ui-interactions.feature # UI interaction scenarios
├── pages/                       # Page Object Model
│   ├── base-page.js            # Base page with common methods
│   ├── login-page.js           # Login page object
│   └── dashboard-page.js       # Dashboard page object
├── steps/                       # Step definitions
│   ├── login-steps.js          # Login step implementations
│   ├── dashboard-steps.js      # Dashboard step implementations
│   └── common-steps.js         # Common step implementations
├── support/                     # Support files
│   ├── world.js                # Cucumber World setup
│   └── hooks.js                # Before/After hooks
├── utils/                       # Utility functions
│   ├── browser-manager.js      # Browser lifecycle management
│   ├── logger.js               # Winston logger configuration
│   └── config-manager.js       # Configuration management
├── reports/                     # Test reports (generated)
├── screenshots/                 # Screenshots (generated)
├── videos/                      # Videos (generated)
├── logs/                        # Log files (generated)
├── allure-results/             # Allure raw data (generated)
├── playwright.config.js        # Playwright configuration
├── cucumber.config.js          # Cucumber configuration
├── package.json                # Dependencies and scripts
├── .env.example                # Environment variables template
├── .gitignore                  # Git ignore rules
└── README.md                   # This file
```

## ✍️ Writing Tests

### Feature File Example
```gherkin
@login @smoke
Feature: User Login
  As a user
  I want to login to the application
  So that I can access my account

  Background:
    Given I am on the login page

  @positive
  Scenario: Successful login
    When I enter email "test@example.com"
    And I enter password "password123"
    And I click the login button
    Then I should see the dashboard

  @negative
  Scenario: Invalid credentials
    When I enter email "invalid@example.com"
    And I enter password "wrongpass"
    And I click the login button
    Then I should see an error message
```

### Step Definition Example
```javascript
const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const LoginPage = require('../pages/login-page');

Given('I am on the login page', async function() {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.navigateToLogin(this.getBaseUrl());
});

When('I enter email {string}', async function(email) {
  await this.loginPage.enterEmail(email);
});

Then('I should see the dashboard', async function() {
  const isVisible = await this.dashboardPage.isDashboardDisplayed();
  expect(isVisible).toBeTruthy();
});
```

### Page Object Example
```javascript
const BasePage = require('./base-page');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.emailInput = 'input[type="email"]';
    this.passwordInput = 'input[type="password"]';
    this.loginButton = 'button[type="submit"]';
  }

  async login(email, password) {
    await this.fill(this.emailInput, email);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
  }
}

module.exports = LoginPage;
```

## 🏆 Best Practices

### Test Design
- ✅ Keep scenarios independent and isolated
- ✅ Use descriptive scenario names
- ✅ Follow Given-When-Then pattern consistently
- ✅ Use Background for common setup steps
- ✅ Tag scenarios for filtering (@smoke, @regression)

### Code Quality
- ✅ Follow Page Object Model pattern
- ✅ Use meaningful variable and function names
- ✅ Keep functions small and focused
- ✅ Add comments for complex logic
- ✅ Use async/await consistently

### Selectors
- ✅ Prefer data-testid attributes
- ✅ Use semantic selectors (aria-label, role)
- ✅ Avoid brittle CSS selectors
- ✅ Store selectors in page objects

### Waits
- ✅ Use explicit waits (waitForSelector)
- ✅ Avoid hard-coded timeouts
- ✅ Wait for specific conditions
- ✅ Use network intercepts when appropriate

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow existing code style
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting PR

## 📧 Contact & Support

**Maintainer**: Ankit Kumar

- 📧 Email: ankit.a0523114022@gmail.com
- 💼 LinkedIn: [Ankit Kumar](https://www.linkedin.com/in/ankit-kumar-58673221b/)
- 🐙 GitHub: [@Ankits3858](https://github.com/Ankits3858)

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🎯 Additional Resources

- [Playwright Documentation](https://playwright.dev/)
- [Cucumber Documentation](https://cucumber.io/docs/)
- [JavaScript Best Practices](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- [BDD with Cucumber](https://cucumber.io/docs/bdd/)

---

**Built with ❤️ using Playwright & Cucumber BDD**

*Happy Testing! 🚀*
