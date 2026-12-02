/// <reference types="cypress" />
import LoginPage from "../../support/pages/LoginPage";
import DashboardPage from "../../support/pages/DashboardPage";
describe('Validar Login - Acesso',()=>{

    const loginPage = new LoginPage()
    const dashboardPage = new DashboardPage() 

    beforeEach(() => {
        cy.visit('/')
    })
    it("Acessar com credenciais válidas", () =>{
        cy.login('admin@stockflow.com','123456');
        dashboardPage.validarExibicaoDashboard()

    }) 

    it("Realizar acesso com credenciais inválidas", () =>{
        cy.login('admin@admin','123')
        loginPage.validarMensagemErroLogin('E-mail ou senha inválidos.');
    })

});


