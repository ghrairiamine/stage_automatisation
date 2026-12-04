Feature: Login

    Feature description: As a user, I want to be able to log in to the application so that I can access my account and perform actions that require authentication.

    Scenario: Login with valid credentials
        Given I am on the login page
        When I enter valid credentials
        Then I should be Logged In