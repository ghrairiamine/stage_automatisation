import searchPageObjects from '../../Page_Objects/Demo Web Shop/searchPageObjects';
var { Given, When, Then, DataTable } = require('@badeball/cypress-cucumber-preprocessor');


When(`I enter {string} in the search box and click search`, keyword => {
    cy.get(searchPageObjects.searchInput).should('be.visible').click().type(keyword);
    cy.get(searchPageObjects.searchButton).should('be.visible').click();
    
});

Then(`Search Result should contain {string}`, (expectedProduct) => {
    cy.get(searchPageObjects.searchResultTitle).should('contain', expectedProduct);
});