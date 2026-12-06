Feature: IoT Dashboard page
  The IoT Dashboard is the home page, so no menu navigation is needed

  Background:
    Given I open the playground app

  Scenario: Move the temperature slider
    When I set the temperature gauge to cx "232.630" and cy "232.630"
    And I drag the temperature gauge by 100 and 100
    Then the temperature should contain "30"
