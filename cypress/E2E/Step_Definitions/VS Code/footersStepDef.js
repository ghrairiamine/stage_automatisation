import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'
import vs_objects from '../../Page_Objects/VS Code/vsObjects'


Then(`Footer navigation elements should be visible`, () => {
    // [Then] Describes the expected outcome or result of the scenario.
    cy.get(vs_objects.footerGithub_href).should('be.visible').find('img').should('have.attr', 'alt', vs_objects.footerGithub_btn)
    cy.get(vs_objects.footerMicrosoft_href).should('be.visible').find('img').should('have.attr', 'alt', vs_objects.footerMicrosoft_btn)
    cy.get(vs_objects.footerLinkedin_href).should('be.visible').find('img').should('have.attr', 'alt', vs_objects.footerLinkedin_btn)
    cy.get(vs_objects.footerBsky_href).should('be.visible').find('img').should('have.attr', 'alt', vs_objects.footerBsky_btn)
    cy.get(vs_objects.footerReddit_href).should('be.visible').find('img').should('have.attr', 'alt', vs_objects.footerReddit_btn)
    cy.get(vs_objects.footerVsCodePodcast_href).should('be.visible').find('img').should('have.attr', 'alt', vs_objects.footerVsCodePodcast_btn)
    cy.get(vs_objects.footerInstagram_href).should('be.visible').find('img').should('have.attr', 'alt', vs_objects.footerInstagram_btn)
    cy.get(vs_objects.footerTiktok_href).should('be.visible').find('img').should('have.attr', 'alt', vs_objects.footerTiktok_btn)
    cy.get(vs_objects.footerYoutube_href).should('be.visible').find('img').should('have.attr', 'alt', vs_objects.footerYoutube_btn)


    cy.get(vs_objects.footerSupport_btn).should('be.visible').and('contain.text', 'Support')
    cy.get(vs_objects.footerPrivacy_btn).should('be.visible').and('contain.text', 'Privacy')
    cy.get(vs_objects.footerTermsOfUse_btn).should('be.visible').and('contain.text', 'Terms of Use')
    cy.get(vs_objects.footerLicense_btn).should('be.visible').and('contain.text', 'License')
    cy.get(vs_objects.footerTickCroix_btn).should('be.visible')
    cy.get(vs_objects.footerYourPrivacyChoices_btn).should('be.visible').and('contain.text', 'Your Privacy Choices')
    cy.get(vs_objects.footerConsumerHealthPrivacy_btn).should('be.visible').and('contain.text', 'Consumer Health Privacy')

});