import homePage from '../../Page_Objects/Demo Web Shop/homePage.js';
import productPage from '../../Page_Objects/Demo Web Shop/productPage.js';
var { Given, When, Then, DataTable } = require('@badeball/cypress-cucumber-preprocessor');

Given(`I navigate to the product page`, () => {
    // [Given] Sets up the initial state of the system.
    cy.get('.top-menu ' + homePage.computersButton).should('be.visible').click();
    cy.get(homePage.desktopsButton).contains('Desktops').should('be.visible').click();
    cy.get(productPage.productTitle).contains('Build your own computer').should('be.visible').click();

});

When(`I select product options and add it to the cart`, () => {
    // [When] Describes the action or event that triggers the scenario.
    cy.get(productPage.processorDropdown).should('be.visible').select(productPage.processorOption1);
    cy.get(productPage.ramDropdown).select(productPage.ramOption2);
    cy.get(productPage.hddRadioButton2).check();
    cy.get(productPage.osRadioButton2).check();
    cy.get(productPage.softwareCheckbox2).check();
    cy.get(productPage.quantityInput).clear().type('1');
    cy.get(productPage.addToCartButton).click();
});

Then(`The product should be added to the cart successfully`, () => {
    // [Then] Describes the expected outcome or result of the scenario.
    cy.get(productPage.shoppingCartLink).click();
    cy.get(productPage.cartItemName).contains('Build your own computer');
    /*cy.screenshot();
    cy.get(productPage.removeFromCartButton).check();
    cy.get(productPage.updateCartButton).click();
    cy.wait(1000);
    cy.screenshot();
    cy.log('Product removed from cart successfully');*/

    
});