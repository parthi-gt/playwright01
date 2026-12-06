Feature: Tooltip page

  Background:
    Given I open the playground app
    And I navigate to the "Tooltip" page

  Scenario: Tooltip shows on hover
    When I hover over the "Top" button
    Then the tooltip should say "This is a tooltip"
