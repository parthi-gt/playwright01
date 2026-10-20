Feature: Demoblaze shopping flow
  As a Demoblaze user
  I want to sign up, log in, and manage my cart
  So that I can purchase products

  Background:
    Given I am on the Demoblaze home page

  Scenario: User can sign up with a new account
    When I sign up with a new random username and password "Test@1234"
    Then the sign up alert should contain "Sign up successful"

  Scenario: User can login, add a product to cart and verify it
    Given I have a signed up user
    When I log in with that user
    And I add "Nexus 6" to the cart
    And I navigate to the cart
    Then "Nexus 6" should be in the cart

  Scenario: User can remove product from cart
    Given I have a signed up user
    When I log in with that user
    And I add "Nexus 6" to the cart
    And I navigate to the cart
    And I remove "Nexus 6" from the cart
    Then "Nexus 6" should not be in the cart
