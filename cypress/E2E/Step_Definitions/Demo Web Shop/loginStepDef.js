import loginPageObjects from '../../Page_Objects/Demo Web Shop/loginPageObjects.js';
var { Given, When, Then, DataTable } = require('@badeball/cypress-cucumber-preprocessor');

beforeEach(() => {
    cy.intercept('POST', '**/login').as('loginRequestAPI');
});

Given('I am on the login page', () => {
    // [Given] Sets up the initial state of the system.
    cy.visit(loginPageObjects.url_env);
});
When('I enter valid credentials', () => {
    // [When] Describes the action or event that triggers the scenario.
    cy.get(loginPageObjects.email_input).should('be.visible').and('have.attr', 'name', 'Email');
    cy.get(loginPageObjects.email_input).type(loginPageObjects.login_email);
    cy.get(loginPageObjects.password_input).should('be.visible').and('have.attr', 'type', 'password').type(loginPageObjects.login_password);
    cy.get(loginPageObjects.login_btn).click();

    cy.wait('@loginRequestAPI').then((interception) => {
        expect(interception.response.statusCode).to.eq(302);
    });

});
Then('I should be Logged In', () => {
    // [Then] Describes the expected outcome or result of the scenario.
    cy.get(loginPageObjects.Home_header)
        .should('be.visible')
        .should('contain.text', 'Log out').should('contain.text', loginPageObjects.login_email);
});