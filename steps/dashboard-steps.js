const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const DashboardPage = require('../pages/dashboard-page');

Given('I am logged in', async function() {
  const LoginPage = require('../pages/login-page');
  const loginPage = new LoginPage(this.page);
  
  await loginPage.navigateToLogin(this.getBaseUrl());
  await loginPage.login(
    process.env.TEST_USER_EMAIL || 'test@example.com',
    process.env.TEST_USER_PASSWORD || 'password123'
  );
  
  this.dashboardPage = new DashboardPage(this.page);
  await this.dashboardPage.waitForDashboardLoad();
});

When('I navigate to the dashboard', async function() {
  this.dashboardPage = new DashboardPage(this.page);
  await this.page.goto(`${this.getBaseUrl()}/dashboard`);
  await this.dashboardPage.waitForDashboardLoad();
});

When('I click on {string} section', async function(sectionName) {
  this.dashboardPage = this.dashboardPage || new DashboardPage(this.page);
  await this.dashboardPage.navigateToSection(sectionName);
});

When('I logout', async function() {
  this.dashboardPage = this.dashboardPage || new DashboardPage(this.page);
  await this.dashboardPage.logout();
});

Then('I should see the dashboard', async function() {
  this.dashboardPage = this.dashboardPage || new DashboardPage(this.page);
  const isDisplayed = await this.dashboardPage.isDashboardDisplayed();
  expect(isDisplayed).toBeTruthy();
});

Then('I should see {string} in the dashboard', async function(text) {
  this.dashboardPage = this.dashboardPage || new DashboardPage(this.page);
  const contentText = await this.dashboardPage.getContentAreaText();
  expect(contentText).toContain(text);
});

Then('the navigation menu should be visible', async function() {
  this.dashboardPage = this.dashboardPage || new DashboardPage(this.page);
  const isVisible = await this.dashboardPage.isNavigationMenuVisible();
  expect(isVisible).toBeTruthy();
});

Then('the dashboard title should be {string}', async function(expectedTitle) {
  this.dashboardPage = this.dashboardPage || new DashboardPage(this.page);
  const title = await this.dashboardPage.getDashboardTitle();
  expect(title).toContain(expectedTitle);
});
