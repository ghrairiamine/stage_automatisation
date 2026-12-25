// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

// ============================================================================
// Commande personnalisée : cy.loginByApi(email, password)
// Objectif : Authentifier un utilisateur sur Demo Web Shop via requêtes HTTP
// (GET + POST) et mettre la session en cache avec cy.session() pour éviter
// de rejouer le formulaire UI de login à chaque scénario.
// ============================================================================
Cypress.Commands.add('loginByApi', (email, password) => {
  const baseUrl = 'https://demowebshop.tricentis.com';

  const createSession = (sessionEmail, sessionPassword) => {
    if (!sessionEmail || !sessionPassword) {
      throw new Error(
        'Missing Demo Web Shop credentials. Configure DWS_EMAIL and DWS_PASSWORD in cypress.env.json.'
      );
    }

    // cy.session() sauvegarde les cookies, le localStorage et le sessionStorage
    // associés à la clé unique ['demowebshop-user', sessionEmail].
    cy.session(
      ['demowebshop-user', sessionEmail],
      () => {
        cy.request({
          method: 'GET',
          url: `${baseUrl}/login`,
        }).then((getRes) => {
          const match = getRes.body.match(
            /name="__RequestVerificationToken"[^>]*value="([^"]+)"/
          );
          const token = match ? match[1] : null;
          const formPayload = {
            Email: sessionEmail,
            Password: sessionPassword,
            RememberMe: 'false',
          };

          if (token) {
            formPayload.__RequestVerificationToken = token;
          }

          cy.request({
            method: 'POST',
            url: `${baseUrl}/login`,
            form: true,
            body: formPayload,
            failOnStatusCode: false,
          }).then((postRes) => {
            expect(postRes.status).to.be.oneOf([200, 302]);

            cy.request({
              method: 'GET',
              url: `${baseUrl}/customer/info`,
              failOnStatusCode: false,
            }).then((customerRes) => {
              expect(customerRes.status).to.eq(200);
              expect(customerRes.body).to.include(sessionEmail);
            });
          });
        });
      },
      {
        validate() {
          cy.request({
            method: 'GET',
            url: `${baseUrl}/customer/info`,
            failOnStatusCode: false,
          }).then((customerRes) => {
            expect(customerRes.status).to.eq(200);
            expect(customerRes.body).to.include(sessionEmail);
            expect(customerRes.body).to.include('Log out');
          });
        },
      }
    );

    cy.visit(`${baseUrl}/`);
  };

  if (email && password) {
    createSession(email, password);
  } else {
    cy.env(['DWS_EMAIL', 'DWS_PASSWORD']).then((env) => {
      createSession(env.DWS_EMAIL, env.DWS_PASSWORD);
    });
  }
});