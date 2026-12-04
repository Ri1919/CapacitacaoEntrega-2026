class ProdutoPage {
    
    elementos = {
        campoProduto: '[data-cy="product-name"]',
        campoSKU: '[data-cy="product-sku"]',
        campoCategoriaProduto: '[data-cy="product-category"]',
        campoQuantidadeProduto: '[data-cy="product-quantity"]',
        campoProdutoMinimo: '[data-cy="product-minimum"]',
        campoPrecoProduto: '[data-cy="product-price"]',
        botaoSalvarProduto: '[data-cy="product-save"]',
        tabelaProdutoCadastrado: '[data-cy="inventory-body"]',

    }

    preencherNomeProduto(produto) {
        cy.get(this.elementos.campoProduto)
            .type(produto);
    }

    preencherSKU(sku) {
        cy.get(this.elementos.campoSKU)
            .type(sku);

    }

    selecionarCategProduto(categProdutos){
        cy.get(this.elementos.campoCategoriaProduto)
            .select(categProdutos);
    }

    preencherQuantidadeProdutos(quantProdutos) {
        cy.get(this.elementos.campoQuantidadeProduto)
            .type(quantProdutos);
    }

    preencherProdutoMinimo(quantProdutoMinimo) {
        cy.get(this.elementos.campoProdutoMinimo)
            .type(quantProdutoMinimo);
    }

    preencherPrecoProduto(precoProduto) {
        cy.get(this.elementos.campoPrecoProduto)
            .type(precoProduto);
    }

    salvarProduto() {
        cy.get(this.elementos.botaoSalvarProduto)
            .click();
    }

    validarProdutCadastradoTabela(produtoCadastroTabela) {
        cy.get(this.elementos.tabelaProdutoCadastrado)
            .should('contain', produtoCadastroTabela);
    }

    validarProdutoJaCadastrado(){
        cy.get('[data-cy="product-feedback"]')
            .should('contain', 'Já existe um produto cadastrado com este SKU.');
    }


} export default ProdutoPage