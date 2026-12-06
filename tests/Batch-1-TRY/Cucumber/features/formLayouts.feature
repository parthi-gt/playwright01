Feature: Form Layouts page
  As a user
  I want to use the "Using the Grid" form
  So that I can enter an email and choose an option

  Background:
    Given I open the playground app
    And I navigate to the "Form Layouts" page

  @smoke @fields
  Scenario: Input fields
    When I fill the grid email with "test@test.com"
    And I clear the grid email
    And I type the grid email "test2@test.com" slowly
    Then the grid email should be "test2@test.com"

  @smoke @radio
  Scenario: Radio buttons
    When I select the grid radio "Option 2"
    Then the grid radio "Option 2" should be checked
    And the grid radio "Option 1" should not be checked
    When I select the grid radio "Option 1"
    Then the grid radio "Option 1" should be checked
    And the grid radio "Option 2" should not be checked
