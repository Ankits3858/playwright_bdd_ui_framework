@dashboard @smoke
Feature: Dashboard Functionality
  As a logged in user
  I want to access dashboard features
  So that I can manage my account and view information

  Background:
    Given I am logged in

  @positive
  Scenario: View dashboard after login
    When I navigate to the dashboard
    Then I should see the dashboard
    And the navigation menu should be visible

  @positive
  Scenario: Navigate to different sections
    When I navigate to the dashboard
    And I click on "Profile" section
    Then the current URL should contain "profile"

  @positive
  Scenario: Logout functionality
    When I navigate to the dashboard
    And I logout
    Then I should see the login page

  @regression
  Scenario: Dashboard displays user information
    When I navigate to the dashboard
    Then I should see "Welcome" in the dashboard

  @regression
  Scenario Outline: Navigate through multiple sections
    When I navigate to the dashboard
    And I click on "<section>" section
    Then the current URL should contain "<url_path>"

    Examples:
      | section   | url_path   |
      | Profile   | profile    |
      | Settings  | settings   |
      | Analytics | analytics  |
