Feature: Datepicker page

  Background:
    Given I open the playground app
    And I navigate to the "Datepicker" page

  Scenario: Pick a date in the future
    When I pick the date 100 days from today
    Then the date field should show the picked date
