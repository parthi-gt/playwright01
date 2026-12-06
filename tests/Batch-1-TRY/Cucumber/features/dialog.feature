Feature: Dialog page

  Background:
    Given I open the playground app
    And I navigate to the "Dialog" page

  Scenario: Click a button inside an iframe
    When I open the dialog with esc close inside the iframe
