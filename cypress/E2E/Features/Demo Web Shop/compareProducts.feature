Feature: Compare Products Feature

    This feature tests the functionality of comparing products on the Demo Web Shop website.

    Scenario: Login, add multiple items to comparison and verify their details

        Given I am on the login page
        When I enter valid credentials
        Then I should be Logged In
        When I add the following products to the compare list
            | Products                                   |
            | Blue Jeans                                 |
            | 50's Rockabilly Polka Dot Top JR Plus Size |
            | Green and blue Sneaker                     |
            | Blue and green Sneaker                     |

        Then I should be navigated to the compare prducts page
        And The compare table should display the correct products and their prices

            | Products                                   | Prices |
            | Blue Jeans                                 | 1.00   |
            | 50's Rockabilly Polka Dot Top JR Plus Size | 11.00  |
            | Green and blue Sneaker                     | 17.56  |
            | Blue and green Sneaker                     | 11.00  |


