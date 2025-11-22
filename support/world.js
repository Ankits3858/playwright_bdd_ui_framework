const { setWorldConstructor, World } = require('@cucumber/cucumber');
const browserManager = require('../utils/browser-manager');
const logger = require('../utils/logger');
const configManager = require('../config/config-manager');

class CustomWorld extends World {
  constructor(options) {
    super(options);
    this.page = null;
    this.browser = null;
    this.context = null;
    this.config = configManager;
    this.logger = logger;
    this.screenshotPath = null;
  }

  async init() {
    const browserType = process.env.BROWSER || this.config.get('browser');
    this.page = await browserManager.launchBrowser(browserType);
    this.browser = browserManager.getBrowser();
    this.context = browserManager.getContext();
    this.logger.info(`Browser initialized: ${browserType}`);
  }

  async cleanup() {
    await browserManager.closeBrowser();
    this.logger.info('Browser closed');
  }

  getPage() {
    return this.page;
  }

  getBrowser() {
    return this.browser;
  }

  getContext() {
    return this.context;
  }

  async takeScreenshot(name) {
    const screenshotPath = `screenshots/${name}_${Date.now()}.png`;
    await this.page.screenshot({ path: screenshotPath, fullPage: true });
    this.screenshotPath = screenshotPath;
    this.logger.info(`Screenshot captured: ${screenshotPath}`);
    return screenshotPath;
  }

  getBaseUrl() {
    return this.config.get('baseUrl');
  }

  getApiUrl() {
    return this.config.get('apiUrl');
  }
}

setWorldConstructor(CustomWorld);

module.exports = CustomWorld;
