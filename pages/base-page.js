const logger = require('../utils/logger');

class BasePage {
  constructor(page) {
    this.page = page;
  }

  async navigate(url) {
    logger.info(`Navigating to: ${url}`);
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  async click(selector, options = {}) {
    logger.info(`Clicking on element: ${selector}`);
    await this.page.waitForSelector(selector, { state: 'visible', timeout: 10000 });
    await this.page.click(selector, options);
  }

  async fill(selector, text, options = {}) {
    logger.info(`Filling element: ${selector} with: ${text}`);
    await this.page.waitForSelector(selector, { state: 'visible', timeout: 10000 });
    await this.page.fill(selector, text, options);
  }

  async getText(selector) {
    logger.info(`Getting text from element: ${selector}`);
    await this.page.waitForSelector(selector, { state: 'visible', timeout: 10000 });
    return await this.page.textContent(selector);
  }

  async getTitle() {
    return await this.page.title();
  }

  async waitForElement(selector, timeout = 30000) {
    logger.info(`Waiting for element: ${selector}`);
    await this.page.waitForSelector(selector, { state: 'visible', timeout });
  }

  async waitForNavigation() {
    await this.page.waitForLoadState('networkidle');
  }

  async takeScreenshot(name) {
    const screenshotPath = `screenshots/${name}_${Date.now()}.png`;
    await this.page.screenshot({ path: screenshotPath, fullPage: true });
    logger.info(`Screenshot saved: ${screenshotPath}`);
    return screenshotPath;
  }

  async isElementVisible(selector, timeout = 5000) {
    try {
      await this.page.waitForSelector(selector, { state: 'visible', timeout });
      return true;
    } catch (error) {
      return false;
    }
  }

  async isElementEnabled(selector) {
    return await this.page.isEnabled(selector);
  }

  async selectDropdown(selector, value) {
    logger.info(`Selecting dropdown option: ${value} from ${selector}`);
    await this.page.selectOption(selector, value);
  }

  async checkCheckbox(selector) {
    await this.page.check(selector);
  }

  async uncheckCheckbox(selector) {
    await this.page.uncheck(selector);
  }

  async pressKey(key) {
    await this.page.keyboard.press(key);
  }

  async hover(selector) {
    await this.page.hover(selector);
  }

  async getCurrentUrl() {
    return this.page.url();
  }

  async reload() {
    await this.page.reload({ waitUntil: 'networkidle' });
  }

  async goBack() {
    await this.page.goBack();
  }

  async goForward() {
    await this.page.goForward();
  }

  async evaluateJS(script) {
    return await this.page.evaluate(script);
  }

  async scrollToElement(selector) {
    await this.page.locator(selector).scrollIntoViewIfNeeded();
  }

  async dragAndDrop(sourceSelector, targetSelector) {
    await this.page.dragAndDrop(sourceSelector, targetSelector);
  }

  async uploadFile(selector, filePath) {
    await this.page.setInputFiles(selector, filePath);
  }

  async acceptDialog() {
    this.page.once('dialog', async dialog => {
      logger.info(`Accepting dialog: ${dialog.message()}`);
      await dialog.accept();
    });
  }

  async dismissDialog() {
    this.page.once('dialog', async dialog => {
      logger.info(`Dismissing dialog: ${dialog.message()}`);
      await dialog.dismiss();
    });
  }
}

module.exports = BasePage;
