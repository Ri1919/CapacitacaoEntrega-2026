import DashboardPage from "../../support/pages/DashboardPage";
import ProdutoPage from "../../support/pages/ProdutoPage";

describe('Cadastro de Produto', () => {
  const dashboardPage = new DashboardPage()
  const produtoPage = new ProdutoPage()

  beforeEach(() => {
    cy.visit('/')
    cy.login('admin@stockflow.com','123456');
    
  });

  it('Cadastrar produto com sucesso', () => {

    const sku = `PROD-${Date.now()}`;

    dashboardPage.clicarBotaoNovoProduto();

    produtoPage.preencherNomeProduto('Monitor LG 24');

    produtoPage.preencherSKU(sku);

    produtoPage.selecionarCategProduto('Eletrônicos');

    produtoPage.preencherQuantidadeProdutos('10');

    produtoPage.preencherProdutoMinimo('2');

    produtoPage.preencherPrecoProduto('899.90');

    produtoPage.salvarProduto();

    produtoPage.validarProdutCadastradoTabela('Monitor LG 24');
  });

  it('Deve impedir SKU duplicado', () => {

    dashboardPage.clicarBotaoNovoProduto();

    produtoPage.preencherNomeProduto('Produto Teste');

    produtoPage.preencherSKU('NOTE-001');

    produtoPage.selecionarCategProduto('Informática');

    produtoPage.preencherQuantidadeProdutos('1');

    produtoPage.preencherProdutoMinimo('1');

    produtoPage.preencherPrecoProduto('10');

    produtoPage.salvarProduto();

    produtoPage.validarProdutoJaCadastrado();
  });

});