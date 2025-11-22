const common = {
  require: ['steps/**/*.js', 'support/**/*.js'],
  format: [
    'progress-bar',
    'html:reports/cucumber-report.html',
    'json:reports/cucumber-report.json',
    'junit:reports/cucumber-report.xml',
    '@cucumber/pretty-formatter',
    'allure-cucumberjs/reporter'
  ],
  formatOptions: {
    snippetInterface: 'async-await'
  },
  parallel: 4,
  retry: 1,
  retryTagFilter: '@flaky'
};

module.exports = {
  default: {
    ...common,
    paths: ['features/**/*.feature'],
    publishQuiet: true
  },
  chrome: {
    ...common,
    paths: ['features/**/*.feature'],
    worldParameters: {
      browser: 'chromium'
    }
  },
  firefox: {
    ...common,
    paths: ['features/**/*.feature'],
    worldParameters: {
      browser: 'firefox'
    }
  },
  webkit: {
    ...common,
    paths: ['features/**/*.feature'],
    worldParameters: {
      browser: 'webkit'
    }
  },
  headed: {
    ...common,
    paths: ['features/**/*.feature'],
    worldParameters: {
      headless: false
    }
  }
};
