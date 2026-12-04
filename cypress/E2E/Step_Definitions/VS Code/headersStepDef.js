import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'
import vs_objects from '../../Page_Objects/VS Code/vsObjects'

Given(`I navigate to VS Code home page`, () => {
    // [Given] Sets up the initial state of the system.
    cy.visit('https://code.visualstudio.com/thank-you?dv=win64user')
});

Then(`I should see elements`, () => {
    // [Then] Describes the expected outcome or result of the scenario.
    cy.get('div[class="thankyou-news-featured-text"]').should('be.visible')
});

Then(`Header navigation elements should be visible`, () => {
    // [Then] Describes the expected outcome or result of the scenario. 
    cy.get(vs_objects.feature_btn).should('be.visible').and('contain.text', 'Features')
    cy.get(vs_objects.docs_btn).should('be.visible').and('contain.text', 'Docs')
    cy.get(vs_objects.releaseNotes_btn).should('be.visible').and('contain.text', 'Release Notes')
    cy.get(vs_objects.blog_btn).should('be.visible').and('contain.text', 'Blog')
    cy.get(vs_objects.learn_btn).should('be.visible').and('contain.text', 'Learn')
    cy.get(vs_objects.events_btn).should('be.visible').and('contain.text', 'Events')
    cy.get(vs_objects.resources_btn).should('be.visible').and('contain.text', 'Resources')
});