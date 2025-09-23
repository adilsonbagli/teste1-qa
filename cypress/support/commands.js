/// <reference types="cypress" />
 
Cypress.Commands.add('login', (email, password) => {

    // 1. Visita a página de login da aplicação

    cy.visit('https://bugbank.netlify.app/', { args: { email, password } }, ({ email, password }) => {

        cy.get('input[name="email"]').should('be.visible').type(username, { log: false, force: true });
 
        cy.get('input[name="password"]').should('be.visible').type(password, { log: false, force: true });
 
        // Caso apareça o prompt "Permanecer conectado?"

        cy.get('input[type="submit"]').then(($btn) => {

            if ($btn.is(':visible')) {

                cy.wrap($btn).click();

            }

        });
 
        cy.wait(10000); // Aguarda redirecionamento

    });
 
    // 4. Confirma que a aplicação autenticou corretamente

    //cy.url().should('include', '/');

});
 