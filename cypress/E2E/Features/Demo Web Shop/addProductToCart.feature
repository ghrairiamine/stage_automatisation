Feature: Add product to cart

    This feature allows users to add products to their shopping cart on the Demo Web Shop website.

    Background:
        Given I am on the login page
        When I enter valid credentials
        Then I should be Logged In

    Scenario: Add a product to the cart

        Given I navigate to the product page
        When I select product options and add it to the cart
        Then The product should be added to the cart successfully
