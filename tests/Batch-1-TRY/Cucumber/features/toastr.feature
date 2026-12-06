Feature: Toastr page
  As a user
  I want to use the checkboxes and dropdowns on the Toastr page

  Background:
    Given I open the playground app
    And I navigate to the "Toastr" page

  Scenario: Checkboxes
    When I uncheck the "Hide on click" checkbox
    Then I can check every checkbox

  Scenario: Lists and dropdowns
    When I select toast type "info"
    Then the toast type should be "info"
    When I select position "bottom-end"
    Then the position should be "bottom-end"
    And I can select every position option
