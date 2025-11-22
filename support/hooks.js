const { Before, After, BeforeAll, AfterAll, Status } = require('@cucumber/cucumber');
const logger = require('../utils/logger');
const fs = require('fs');
const path = require('path');

BeforeAll(async function() {
  logger.info('=== Test Execution Started ===');
  logger.info(`Environment: ${process.env.ENVIRONMENT || 'staging'}`);
  logger.info(`Browser: ${process.env.BROWSER || 'chromium'}`);
  
  const directories = ['screenshots', 'videos', 'logs', 'allure-results', 'reports'];
  directories.forEach(dir => {
    const dirPath = path.join(process.cwd(), dir);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
      logger.info(`Created directory: ${dir}`);
    }
  });
});

Before(async function(scenario) {
  logger.info(`Starting scenario: ${scenario.pickle.name}`);
  logger.info(`Feature: ${scenario.gherkinDocument.feature.name}`);
  logger.info(`Tags: ${scenario.pickle.tags.map(tag => tag.name).join(', ')}`);
  
  await this.init();
});

After(async function(scenario) {
  const scenarioName = scenario.pickle.name.replace(/[^a-zA-Z0-9]/g, '_');
  
  if (scenario.result.status === Status.FAILED) {
    logger.error(`Scenario FAILED: ${scenario.pickle.name}`);
    logger.error(`Error: ${scenario.result.message}`);
    
    try {
      const screenshotPath = await this.takeScreenshot(`FAILED_${scenarioName}`);
      this.attach(fs.readFileSync(screenshotPath), 'image/png');
      logger.info(`Screenshot attached for failed scenario`);
    } catch (error) {
      logger.error(`Failed to capture screenshot: ${error.message}`);
    }
  } else if (scenario.result.status === Status.PASSED) {
    logger.info(`Scenario PASSED: ${scenario.pickle.name}`);
  } else {
    logger.warn(`Scenario ${scenario.result.status}: ${scenario.pickle.name}`);
  }
  
  await this.cleanup();
});

AfterAll(async function() {
  logger.info('=== Test Execution Completed ===');
});
