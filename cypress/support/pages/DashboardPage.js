class DashboardPage {
    
    elementos = {
        campoEmail: '[data-cy="login-email"]',
        campoSenha: '[data-cy="login-password"]',
        botaoEntrar: 'button[data-cy="login-submit"]'
    }

    validarExibicaoDashboard(){
        cy.get("#page-dashboard").should("be.visible")
    }
} export default DashboardPage