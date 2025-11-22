const { chromium, firefox, webkit } = require('@playwright/test');
require('dotenv').config();

class BrowserManager {
  constructor() {
    this.browser = null;
    this.context = null;
    this.page = null;
  }

  async launchBrowser(browserType = 'chromium', options = {}) {
    const headless = process.env.HEADLESS !== 'false';
    const slowMo = parseInt(process.env.SLOW_MO) || 0;

    const launchOptions = {
      headless,
      slowMo,
      args: ['--start-maximized'],
      ...options
    };

    switch (browserType) {
      case 'firefox':
        this.browser = await firefox.launch(launchOptions);
        break;
      case 'webkit':
        this.browser = await webkit.launch(launchOptions);
        break;
      default:
        this.browser = await chromium.launch(launchOptions);
    }

    this.context = await this.browser.newContext({
      viewport: { width: 1920, height: 1080 },
      recordVideo: process.env.RECORD_VIDEO === 'true' ? { dir: 'videos/' } : undefined,
      ignoreHTTPSErrors: true,
      acceptDownloads: true
    });

    this.page = await this.context.newPage();
    return this.page;
  }

  async closeBrowser() {
    if (this.page) await this.page.close();
    if (this.context) await this.context.close();
    if (this.browser) await this.browser.close();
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
}

module.exports = new BrowserManager();
