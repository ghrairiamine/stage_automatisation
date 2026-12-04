Feature: End-to-End Shopping Experience

    This feature tests the complete shopping experience on the Demo Web Shop website from logging in to payment.

    Scenario: Complete the payment process

        Given I am logged in via API session cookie
        Then I should be Logged In
        When I navigate to the product page
        And I select product options and add it to the cart
        Then The product should be added to the cart successfully
        When I proceed to the checkout page
        And I enter valid payment details and confirm the payment
        Then the payment should be processed successfully
        Then I am logged out of the application




