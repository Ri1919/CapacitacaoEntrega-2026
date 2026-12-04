class DashboardPage {
    
    elementos = {
        areaDashboard: "#page-dashboard",
        botaoNovoProduto: '[data-cy="nav-new-product"]',
        botaoConsultarEstoque: '[data-cy="nav-inventory"]'
    }

    validarExibicaoDashboard(){
        cy.get(this.elementos.areaDashboard).should("be.visible")
    }

    clicarBotaoNovoProduto(){
        cy.get(this.elementos.botaoNovoProduto).click();
    }

    clicarConsultarEstoque() {
        cy.get(this.elementos.botaoConsultarEstoque)
            .click();
    }


} export default DashboardPage