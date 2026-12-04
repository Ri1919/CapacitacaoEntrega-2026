class EstoquePage{
    
    elementos = {
        campoProduto:'[data-cy="inventory-search"]',
        listaProduto: '[data-cy="inventory-body"]',
        comboboxStatusEstoque: '[data-cy="inventory-status"]',
        botaoLimparFiltro: '[data-cy="clear-filters"]',


    }

    filtrarPorProduto(nomeProduto){
        cy.get(this.elementos.campoProduto)
            .type(nomeProduto);
    }

    validarProdutoRetornado(produto){
        cy.get(this.elementos.listaProduto)
            .should('contain', produto);
    }

    filtrarStatusEstoque(statusEstoque){
        cy.get(this.elementos.comboboxStatusEstoque)
            .select(statusEstoque);
    }

    validarProdutoEstoqueBaixo(produto){
        cy.get(this.elementos.listaProduto)
            .should('contain', produto);
    }

    clicarLimparFiltro(){
        cy.get(this.elementos.botaoLimparFiltro)
            .click();
    }

    validarCampoNomeProdutoVazio(){
        cy.get(this.elementos.listaProduto)
            .should('have.value', '');
    }


} export default EstoquePage