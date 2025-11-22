const { Given, When, Then, setDefaultTimeout } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

setDefaultTimeout(60000);

Given('I wait for {int} seconds', async function(seconds) {
  await this.page.waitForTimeout(seconds * 1000);
});

When('I click on element {string}', async function(selector) {
  await this.page.click(selector);
});

When('I fill {string} with {string}', async function(selector, text) {
  await this.page.fill(selector, text);
});

When('I press {string} key', async function(key) {
  await this.page.keyboard.press(key);
});

When('I hover over {string}', async function(selector) {
  await this.page.hover(selector);
});

When('I scroll to {string}', async function(selector) {
  await this.page.locator(selector).scrollIntoViewIfNeeded();
});

When('I reload the page', async function() {
  await this.page.reload({ waitUntil: 'networkidle' });
});

When('I go back', async function() {
  await this.page.goBack();
});

When('I take a screenshot named {string}', async function(name) {
  await this.takeScreenshot(name);
});

Then('I should see element {string}', async function(selector) {
  await this.page.waitForSelector(selector, { state: 'visible', timeout: 10000 });
  const isVisible = await this.page.isVisible(selector);
  expect(isVisible).toBeTruthy();
});

Then('I should not see element {string}', async function(selector) {
  const isVisible = await this.page.isVisible(selector);
  expect(isVisible).toBeFalsy();
});

Then('the element {string} should contain text {string}', async function(selector, expectedText) {
  const text = await this.page.textContent(selector);
  expect(text).toContain(expectedText);
});

Then('the page title should be {string}', async function(expectedTitle) {
  const title = await this.page.title();
  expect(title).toBe(expectedTitle);
});

Then('the page title should contain {string}', async function(expectedText) {
  const title = await this.page.title();
  expect(title).toContain(expectedText);
});

Then('the current URL should be {string}', async function(expectedUrl) {
  const currentUrl = this.page.url();
  expect(currentUrl).toBe(expectedUrl);
});

Then('the current URL should contain {string}', async function(expectedPath) {
  const currentUrl = this.page.url();
  expect(currentUrl).toContain(expectedPath);
});

Then('the element {string} should be enabled', async function(selector) {
  const isEnabled = await this.page.isEnabled(selector);
  expect(isEnabled).toBeTruthy();
});

Then('the element {string} should be disabled', async function(selector) {
  const isDisabled = await this.page.isDisabled(selector);
  expect(isDisabled).toBeTruthy();
});

Then('I should see {int} elements matching {string}', async function(count, selector) {
  const elements = await this.page.$$(selector);
  expect(elements.length).toBe(count);
});
