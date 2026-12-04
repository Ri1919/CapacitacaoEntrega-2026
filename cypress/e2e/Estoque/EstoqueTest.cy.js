import EstoquePage from "../../support/pages/EstoquePage";
import DashboardPage from "../../support/pages/DashboardPage";

describe('Consulta de Estoque', () => {
    
    const estoquePage = new EstoquePage()
    const dashboardPage = new DashboardPage() 

  beforeEach(() => {
    cy.visit('/')
    cy.login('admin@stockflow.com','123456');

    dashboardPage.clicarConsultarEstoque();
  });

  it('Deve pesquisar produto por nome', () => {

    estoquePage.filtrarPorProduto('Notebook');

    estoquePage.validarProdutoRetornado('Notebook corporativo');
  });

  it('Deve filtrar estoque baixo', () => {

    estoquePage.filtrarStatusEstoque('Estoque baixo');

    estoquePage.validarProdutoEstoqueBaixo('Mouse sem fio');
  });

  it('Deve limpar filtros', () => {

    estoquePage.filtrarPorProduto('Notebook');

    estoquePage.clicarLimparFiltro();

    estoquePage.validarCampoNomeProdutoVazio();
  });

});