require('dotenv').config();

class ConfigManager {
  constructor() {
    this.config = new Map();
    this.loadConfiguration();
  }

  loadConfiguration() {
    const environment = process.env.ENVIRONMENT || 'staging';

    this.config.set('environment', environment);
    this.config.set('baseUrl', this.getBaseUrl(environment));
    this.config.set('apiUrl', this.getApiUrl(environment));
    this.config.set('headless', process.env.HEADLESS !== 'false');
    this.config.set('browser', process.env.BROWSER || 'chromium');
    this.config.set('timeout', parseInt(process.env.TIMEOUT) || 60000);
    this.config.set('parallelWorkers', parseInt(process.env.PARALLEL_WORKERS) || 4);
    this.config.set('retries', parseInt(process.env.RETRIES) || 1);
  }

  getBaseUrl(environment) {
    switch (environment) {
      case 'production':
        return process.env.PRODUCTION_URL || 'https://app.example.com';
      case 'staging':
        return process.env.STAGING_URL || 'https://staging.example.com';
      default:
        return process.env.BASE_URL || 'https://example.com';
    }
  }

  getApiUrl(environment) {
    switch (environment) {
      case 'production':
        return process.env.API_PRODUCTION_URL || 'https://api.example.com';
      case 'staging':
        return process.env.API_STAGING_URL || 'https://api-staging.example.com';
      default:
        return process.env.API_BASE_URL || 'https://api.example.com';
    }
  }

  get(key) {
    return this.config.get(key);
  }

  set(key, value) {
    this.config.set(key, value);
  }

  getEnvironment() {
    return {
      name: this.get('environment'),
      baseUrl: this.get('baseUrl'),
      apiUrl: this.get('apiUrl')
    };
  }
}

module.exports = new ConfigManager();
