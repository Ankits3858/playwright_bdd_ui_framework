const BasePage = require('./base-page');

class DashboardPage extends BasePage {
  constructor(page) {
    super(page);
    this.dashboardHeader = 'h1:has-text("Dashboard"), h2:has-text("Dashboard"), [class*="dashboard"]';
    this.userProfile = '[class*="profile"], [class*="user-menu"]';
    this.logoutButton = 'button:has-text("Logout"), a:has-text("Logout"), button:has-text("Sign out")';
    this.navigationMenu = 'nav, [class*="navigation"], [role="navigation"]';
    this.contentArea = '[class*="content"], main, [role="main"]';
    this.notificationIcon = '[class*="notification"], [class*="bell"]';
  }

  async waitForDashboardLoad() {
    await this.waitForElement(this.dashboardHeader);
  }

  async isDashboardDisplayed() {
    return await this.isElementVisible(this.dashboardHeader);
  }

  async clickUserProfile() {
    await this.click(this.userProfile);
  }

  async logout() {
    await this.clickUserProfile();
    await this.click(this.logoutButton);
  }

  async getDashboardTitle() {
    return await this.getText(this.dashboardHeader);
  }

  async navigateToSection(sectionName) {
    const sectionLink = `a:has-text("${sectionName}"), button:has-text("${sectionName}")`;
    await this.click(sectionLink);
  }

  async isNavigationMenuVisible() {
    return await this.isElementVisible(this.navigationMenu);
  }

  async hasNotifications() {
    return await this.isElementVisible(this.notificationIcon);
  }

  async getContentAreaText() {
    return await this.getText(this.contentArea);
  }
}

module.exports = DashboardPage;
