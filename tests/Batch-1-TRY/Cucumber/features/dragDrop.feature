Feature: Drag & Drop page

  Background:
    Given I open the playground app
    And I navigate to the "Drag & Drop" page

  Scenario: Drag tasks to the drop list
    When I drag "Clean my room" to the drop list
    And I drag "Get groceries" to the drop list with the mouse
