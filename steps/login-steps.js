const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const LoginPage = require('../pages/login-page');

Given('I am on the login page', async function() {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.navigateToLogin(this.getBaseUrl());
});

Given('I navigate to {string}', async function(url) {
  await this.page.goto(url);
});

When('I enter email {string}', async function(email) {
  this.loginPage = this.loginPage || new LoginPage(this.page);
  await this.loginPage.enterEmail(email);
});

When('I enter password {string}', async function(password) {
  this.loginPage = this.loginPage || new LoginPage(this.page);
  await this.loginPage.enterPassword(password);
});

When('I click the login button', async function() {
  this.loginPage = this.loginPage || new LoginPage(this.page);
  await this.loginPage.clickLoginButton();
});

When('I login with email {string} and password {string}', async function(email, password) {
  this.loginPage = this.loginPage || new LoginPage(this.page);
  await this.loginPage.login(email, password);
});

Then('I should see the login page', async function() {
  this.loginPage = this.loginPage || new LoginPage(this.page);
  const isVisible = await this.loginPage.isElementVisible(this.loginPage.emailInput);
  expect(isVisible).toBeTruthy();
});

Then('I should see an error message', async function() {
  this.loginPage = this.loginPage || new LoginPage(this.page);
  const errorDisplayed = await this.loginPage.isErrorDisplayed();
  expect(errorDisplayed).toBeTruthy();
});

Then('the error message should contain {string}', async function(expectedText) {
  this.loginPage = this.loginPage || new LoginPage(this.page);
  const errorMessage = await this.loginPage.getErrorMessage();
  expect(errorMessage).toContain(expectedText);
});

Then('the login button should be enabled', async function() {
  this.loginPage = this.loginPage || new LoginPage(this.page);
  const isEnabled = await this.loginPage.isLoginButtonEnabled();
  expect(isEnabled).toBeTruthy();
});

Then('the login button should be disabled', async function() {
  this.loginPage = this.loginPage || new LoginPage(this.page);
  const isEnabled = await this.loginPage.isLoginButtonEnabled();
  expect(isEnabled).toBeFalsy();
});
