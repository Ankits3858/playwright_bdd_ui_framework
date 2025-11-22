# 📝 Writing Tests Guide

## Feature File Structure

### Basic Feature File
```gherkin
@tag
Feature: Feature Name
  Description of the feature

  Background:
    Given common setup steps

  Scenario: Scenario name
    Given precondition
    When action
    Then expected result
```

### Complete Example
```gherkin
@login @smoke
Feature: User Authentication
  As a user
  I want to login to the application
  So that I can access my account

  Background:
    Given I navigate to the application

  @positive
  Scenario: Successful login with valid credentials
    Given I am on the login page
    When I enter email "user@example.com"
    And I enter password "password123"
    And I click the login button
    Then I should see the dashboard
    And I should see welcome message

  @negative
  Scenario: Login with invalid credentials
    Given I am on the login page
    When I login with email "invalid@test.com" and password "wrong"
    Then I should see an error message
    And the error message should contain "Invalid credentials"

  @outline
  Scenario Outline: Login with multiple users
    Given I am on the login page
    When I login with email "<email>" and password "<password>"
    Then I should see "<result>"

    Examples:
      | email           | password    | result    |
      | user@test.com   | pass123     | dashboard |
      | admin@test.com  | admin123    | admin     |
```

## Step Definitions

### Creating Step Definitions
```javascript
const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

Given('I am on the login page', async function() {
  await this.page.goto(`${this.config.baseUrl}/login`);
});

When('I enter email {string}', async function(email) {
  await this.page.fill('input[type="email"]', email);
});

When('I click the {string} button', async function(buttonText) {
  await this.page.click(`button:has-text("${buttonText}")`);
});

Then('I should see the dashboard', async function() {
  await expect(this.page).toHaveURL(/.*dashboard/);
});
```

### Using Parameters
```javascript
// String parameter
When('I enter {string} in the field', async function(text) {
  await this.page.fill('input', text);
});

// Integer parameter
When('I wait for {int} seconds', async function(seconds) {
  await this.page.waitForTimeout(seconds * 1000);
});

// Table parameter
Given('the following users exist:', async function(dataTable) {
  const users = dataTable.hashes();
  for (const user of users) {
    await createUser(user.email, user.password);
  }
});
```

## Page Objects

### Creating Page Objects
```javascript
const BasePage = require('./base-page');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    // Define selectors
    this.selectors = {
      emailInput: 'input[type="email"]',
      passwordInput: 'input[type="password"]',
      loginButton: 'button[type="submit"]',
      errorMessage: '.error-message'
    };
  }

  // Page actions
  async enterEmail(email) {
    await this.fill(this.selectors.emailInput, email);
  }

  async enterPassword(password) {
    await this.fill(this.selectors.passwordInput, password);
  }

  async clickLogin() {
    await this.click(this.selectors.loginButton);
  }

  async login(email, password) {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  // Verifications
  async isErrorDisplayed() {
    return await this.isElementVisible(this.selectors.errorMessage);
  }

  async getErrorMessage() {
    return await this.getText(this.selectors.errorMessage);
  }
}

module.exports = LoginPage;
```

## Best Practices

### Feature Files
✅ **DO:**
- Use descriptive scenario names
- Keep scenarios independent
- Use Background for common setup
- Tag scenarios appropriately
- Write from user perspective

❌ **DON'T:**
- Make scenarios depend on each other
- Write technical implementation details
- Create overly long scenarios
- Skip tags for categorization

### Step Definitions
✅ **DO:**
- Keep steps reusable
- Use page objects
- Add meaningful assertions
- Handle waits properly
- Use descriptive names

❌ **DON'T:**
- Put selectors in steps
- Use hard-coded waits
- Skip error handling
- Write duplicate steps

### Page Objects
✅ **DO:**
- Encapsulate page actions
- Use meaningful method names
- Store selectors as properties
- Extend base page
- Add helper methods

❌ **DON'T:**
- Include assertions in page objects
- Make pages too complex
- Use absolute waits
- Duplicate code

## Tags Best Practices

### Common Tags
- `@smoke` - Critical path tests
- `@regression` - Full regression suite
- `@wip` - Work in progress
- `@skip` - Skip temporarily
- `@flaky` - Known flaky tests

### Running Tagged Tests
```bash
# Run smoke tests
npm test -- --tags "@smoke"

# Run smoke AND login
npm test -- --tags "@smoke and @login"

# Run smoke OR regression
npm test -- --tags "@smoke or @regression"

# Skip WIP tests
npm test -- --tags "not @wip"
```

## Example Test Patterns

### Login Test
```gherkin
@login @smoke
Feature: Login
  Scenario: Successful login
    Given I am on the login page
    When I login with valid credentials
    Then I should be logged in
```

### Form Submission
```gherkin
@form @positive
Feature: Contact Form
  Scenario: Submit contact form
    Given I am on the contact page
    When I fill the contact form:
      | Field   | Value              |
      | Name    | John Doe           |
      | Email   | john@example.com   |
      | Message | Test message       |
    And I submit the form
    Then I should see success message
```

### Data-Driven Test
```gherkin
@search @outline
Feature: Search
  Scenario Outline: Search for products
    Given I am on the homepage
    When I search for "<product>"
    Then I should see "<result>" in results

    Examples:
      | product  | result   |
      | laptop   | Laptop   |
      | phone    | Phone    |
```

## Additional Resources

- [Cucumber Gherkin Syntax](https://cucumber.io/docs/gherkin/)
- [Playwright Selectors](https://playwright.dev/docs/selectors)
- [Playwright API](https://playwright.dev/docs/api/class-playwright)

Happy Test Writing! 🎯
