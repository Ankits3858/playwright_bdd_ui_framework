const BasePage = require('./base-page');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.emailInput = 'input[type="email"], input[name="email"], #email';
    this.passwordInput = 'input[type="password"], input[name="password"], #password';
    this.loginButton = 'button[type="submit"], button:has-text("Login"), button:has-text("Sign in")';
    this.errorMessage = '.error-message, .alert-danger, [class*="error"]';
    this.forgotPasswordLink = 'a:has-text("Forgot"), a:has-text("Reset")';
    this.signUpLink = 'a:has-text("Sign up"), a:has-text("Register")';
  }

  async navigateToLogin(baseUrl) {
    await this.navigate(`${baseUrl}/login`);
  }

  async enterEmail(email) {
    await this.fill(this.emailInput, email);
  }

  async enterPassword(password) {
    await this.fill(this.passwordInput, password);
  }

  async clickLoginButton() {
    await this.click(this.loginButton);
  }

  async login(email, password) {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  async getErrorMessage() {
    return await this.getText(this.errorMessage);
  }

  async isErrorDisplayed() {
    return await this.isElementVisible(this.errorMessage);
  }

  async clickForgotPassword() {
    await this.click(this.forgotPasswordLink);
  }

  async clickSignUp() {
    await this.click(this.signUpLink);
  }

  async isLoginButtonEnabled() {
    return await this.isElementEnabled(this.loginButton);
  }
}

module.exports = LoginPage;
