@ui @regression
Feature: UI Elements and Interactions
  As a user
  I want to interact with various UI elements
  So that I can perform different actions

  @positive
  Scenario: Click and navigate elements
    Given I navigate to "https://example.com"
    When I click on element "button.primary"
    Then I should see element ".success-message"

  @positive
  Scenario: Form input and submission
    Given I navigate to "https://example.com/form"
    When I fill "input[name='username']" with "testuser"
    And I fill "input[name='email']" with "test@example.com"
    And I click on element "button[type='submit']"
    Then the element ".confirmation" should contain text "submitted"

  @positive
  Scenario: Keyboard interactions
    Given I navigate to "https://example.com/search"
    When I fill "input[type='search']" with "playwright testing"
    And I press "Enter" key
    Then the current URL should contain "search"

  @visual
  Scenario: Screenshot capture
    Given I navigate to "https://example.com"
    When I take a screenshot named "homepage"
    Then the page title should contain "Example"
