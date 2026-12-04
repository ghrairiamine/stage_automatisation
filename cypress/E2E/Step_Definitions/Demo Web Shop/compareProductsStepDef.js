import compareProductsPageObjects from '../../Page_Objects/Demo Web Shop/compareProductsPageObjects';
var { Given, When, Then, DataTable } = require('@badeball/cypress-cucumber-preprocessor');

/*Given(`I am on the login page`, () => {
    // [Given] Sets up the initial state of the system.
});

When(`I enter valid credentials`, () => {
    // [When] Describes the action or event that triggers the scenario.
});

Then(`I should be Logged In`, () => {
    // [Then] Describes the expected outcome or result of the scenario.
});*/

When(`I add the following products to the compare list`, (dataTable) => {

//1. Convertir le Data Table en une liste d'objets exploitables
const products = dataTable.hashes();

//2. Parcourir chaque produit de la liste un par un 
products.forEach((row) => {
    const productName = row.Products; //Récupérer le nom du produit à partir de la ligne du Data Table
    cy.log('Ajout du produit au comparateur : ' +productName); //Afficher le nom du produit dans la console
    
    //3. Rechercher le produit dans la barre de recherche du site
    cy.get(compareProductsPageObjects.searchBox).should('be.visible').clear().type(productName);
    cy.get(compareProductsPageObjects.searchButton).should('be.visible').click();

    //4. Cliquer sur le lien du produit dans les résultats pour ouvrir sa fiche détaillée
        cy.contains(compareProductsPageObjects.productTitle, productName).click();

    //5. Sur la fiche détaillée, cibler le bloc .product-essential pour cliquer sur le bouton d'ajout
        cy.get('.product-essential').within(() => {
            cy.get(compareProductsPageObjects.addToCompareButton).click();
        });

}) 

});


Then(`I should be navigated to the compare prducts page`, () => {

    //Vérifier que l'URL contient le chemin /compareproducts et que le titre de la page est "Compare products"
    cy.url().should('include', '/compareproducts');
    cy.get('.page-title h1').should('be.visible').and('have.text', 'Compare products'); 
});




Then(`The compare table should display the correct products and their prices`, (dataTable) => {
    
    // 1. Convertir le tableau Gherkin en objets exploitables
    const expectedProducts = dataTable.hashes(); 
                                                
    const productNames = [];
    const productPrices = [];

    // 2. Remplir les listes dynamiquement en parcourant le tableau DOM de la page de comparaison
    cy.get(compareProductsPageObjects.productNameCell).each(($cell) => {
        productNames.push($cell.text().trim());
    });

    cy.get(compareProductsPageObjects.productPriceCell).each(($cell) => {
        productPrices.push($cell.text().trim());
    }).then(() => {

        // 3. Valider que chaque produit et prix attendus sont bien présents dans les listes récupérées
        expectedProducts.forEach(row => {
            expect(productNames).to.include(row.Products); 
            expect(productPrices).to.include(row.Prices); 

});

});

});
