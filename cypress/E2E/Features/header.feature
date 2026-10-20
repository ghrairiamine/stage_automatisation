Feature: Header

    As a VS Code website visitor
    I want to access the header navigation menu
    So that I can easily navigate to key pages like Docs, Updates, and Blog

    Scenario: Verify the visibility of the header navigation elements

        Given I navigate to VS Code home page
        Then I should see elements
        Then Header navigation elements should be visible

