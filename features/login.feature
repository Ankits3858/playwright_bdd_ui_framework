@login @smoke
Feature: User Login
  As a user
  I want to be able to login to the application
  So that I can access my account

  Background:
    Given I am on the login page

  @positive
  Scenario: Successful login with valid credentials
    When I enter email "test@example.com"
    And I enter password "password123"
    And I click the login button
    Then I should see the dashboard

  @negative
  Scenario: Login attempt with invalid email
    When I enter email "invalid@example.com"
    And I enter password "password123"
    And I click the login button
    Then I should see an error message

  @negative
  Scenario: Login attempt with invalid password
    When I enter email "test@example.com"
    And I enter password "wrongpassword"
    And I click the login button
    Then I should see an error message

  @negative
  Scenario: Login attempt with empty credentials
    When I click the login button
    Then the login button should be disabled

  @positive
  Scenario Outline: Login with multiple valid users
    When I login with email "<email>" and password "<password>"
    Then I should see the dashboard

    Examples:
      | email              | password    |
      | user1@example.com  | password123 |
      | user2@example.com  | password456 |
      | admin@example.com  | admin123    |
