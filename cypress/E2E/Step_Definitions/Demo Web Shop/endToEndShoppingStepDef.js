import endToEndShoppingPageObjects from '../../Page_Objects/Demo Web Shop/endToEndShoppPageObjects.js';
var { Given, When, Then, DataTable } = require('@badeball/cypress-cucumber-preprocessor');

Given('I am logged in via API session cookie', () => {
  cy.env(['DWS_EMAIL', 'DWS_PASSWORD']).then(({ DWS_EMAIL, DWS_PASSWORD } = {}) => {
    cy.loginByApi(
      DWS_EMAIL,
      DWS_PASSWORD
    );
  });
});


When(`I proceed to the checkout page`, () => {
    // [When] Describes the action or event that triggers the scenario.
    cy.get(endToEndShoppingPageObjects.checkBox).should('be.visible').check();
    cy.get(endToEndShoppingPageObjects.checkoutButton).should('be.visible').click();
});


beforeEach(() => {
    cy.intercept('POST', '**/checkout/*').as('confirmPaymentAPI');
});

When(`I enter valid payment details and confirm the payment`, () => {
    // [When] Describes the action or event that triggers the scenario.
    cy.get(endToEndShoppingPageObjects.billingAddressDropdown).should('be.visible').select(endToEndShoppingPageObjects.billingAddressOption2);
    cy.get(endToEndShoppingPageObjects.firstNameInput).should('be.visible').clear().type('Amine');
    cy.get(endToEndShoppingPageObjects.lastNameInput).should('be.visible').clear().type('Ghrairi');
    cy.get(endToEndShoppingPageObjects.emailInput).should('be.visible').clear().type('ghrairi.amine20@gmail.com');
    cy.get(endToEndShoppingPageObjects.countryDropdown).should('be.visible').select(endToEndShoppingPageObjects.countryOption);
    cy.get(endToEndShoppingPageObjects.stateDropdown).should('be.visible').select(endToEndShoppingPageObjects.stateOption);
    cy.get(endToEndShoppingPageObjects.cityInput).should('be.visible').clear().type('New York');
    cy.get(endToEndShoppingPageObjects.address1Input).should('be.visible').clear().type('123 Main Street');
    cy.get(endToEndShoppingPageObjects.postalCodeInput).should('be.visible').clear().type('10001');
    cy.get(endToEndShoppingPageObjects.phoneNumberInput).should('be.visible').clear().type('555-1234');
    cy.get(endToEndShoppingPageObjects.billingContinueButton).should('be.visible').click();
    cy.get(endToEndShoppingPageObjects.shippingAddressDropdown).should('be.visible').select(endToEndShoppingPageObjects.shippingAddressOption);
    cy.get(endToEndShoppingPageObjects.shippingContinueButton).should('be.visible').click();
    cy.get(endToEndShoppingPageObjects.shippingMethodradio).should('be.visible').click();
    cy.get(endToEndShoppingPageObjects.shippingMethodContinueButton).should('be.visible').click();
    cy.get(endToEndShoppingPageObjects.paymentMetodradio).should('be.visible').click();
    cy.get(endToEndShoppingPageObjects.paymentMethodContinueButton).should('be.visible').click();
    cy.get(endToEndShoppingPageObjects.paymentInformationMessage).should('be.visible').and('contain.text', 'You will pay by COD');
    cy.get(endToEndShoppingPageObjects.paymentInformationContinueButton).should('be.visible').click();
    cy.get(endToEndShoppingPageObjects.confirmOrderButton).should('be.visible').click();

    cy.wait('@confirmPaymentAPI').then((interception) => {
        expect(interception.response.statusCode).to.eq(200);
    });         

});

Then(`the payment should be processed successfully`, () => {
    // [Then] Describes the expected outcome or result of the scenario.
    cy.get(endToEndShoppingPageObjects.successMessage).should('be.visible').and('contain.text', 'Your order has been successfully processed!');
});

Then(`I am logged out of the application`, () => {
    // [Then] Describes an additional action or condition that should be met after the main scenario steps.
    cy.get(endToEndShoppingPageObjects.logoutButton).should('be.visible').click();
    cy.get(endToEndShoppingPageObjects.loginButton).should('be.visible').and('contain.text', 'Log in');
});
