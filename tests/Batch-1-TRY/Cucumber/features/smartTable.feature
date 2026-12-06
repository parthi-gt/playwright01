Feature: Smart Table page
  As a user
  I want to delete, edit and filter rows in the Smart Table

  Background:
    Given I open the playground app
    And I navigate to the "Smart Table" page

  Scenario: Delete a row using the dialog box
    When I delete the row "mdo@gmail.com" and accept the dialog "Are you sure you want to delete?"
    Then the row "mdo@gmail.com" should not be visible

  Scenario: Edit rows in the table
    When I change the age of "twitter@outlook.com" to "35"
    Then the age of "twitter@outlook.com" should be "35"
    When I change the email of id "10" to "test@test.com"
    Then the email of id "10" should be "test@test.com"

  Scenario Outline: Filter the table by age <age>
    When I filter the table by age "<age>"
    Then every row should have age "<age>"

    Examples:
      | age |
      | 20  |
      | 30  |
      | 40  |

  Scenario: Filter with an age that does not exist
    When I filter the table by age "200"
    Then the table should show no data
