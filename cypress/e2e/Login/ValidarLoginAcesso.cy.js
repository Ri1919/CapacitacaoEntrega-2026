/// <reference types="cypress" />

describe('Validar Login - Acesso',()=>{
    it("Acessar com credenciais válidas", () =>{
        cy.visit('http://127.0.0.1:5500/stockflow_controle_estoque.html')
        cy.get('#login-email').type('admin@stockflow.com')
        cy.get('[data-cy="login-password"]').type('123456')
        cy.get('button[data-cy="login-submit"]').click()
        cy.contains('Visão geral').should('be.visible')
    }) 
});