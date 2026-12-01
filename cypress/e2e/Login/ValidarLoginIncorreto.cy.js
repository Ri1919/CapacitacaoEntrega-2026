/// <reference types="cypress" />
 
describe('Verificar Login inválido',()=>{
    it("Realizar acesso com credenciais inválidas", () =>{
        cy.visit('http://127.0.0.1:5500/stockflow_controle_estoque.html')
        cy.get('#login-email').type('admin@admin')
        cy.get('[data-cy="login-password"]').type('123')
        cy.get('button[data-cy="login-submit"]').click()
        cy.contains('E-mail ou senha inválidos.').should('be.visible')
    })
});
 