describe('Cadastro', () => {
    beforeEach(() => {
        cy.intercept('POST', '/usuarios').as('cadastro');
        cy.visit("https://front.serverest.dev/login");
    });

    it('Realizando um cadastro', () => {
        cy.get('[data-testid=cadastrar]').click();
        cy.contains(".font-robot", "Cadastro");
        preencherCadastro();
        cy.get('[data-testid=cadastrar]').click();
        cy.wait('@cadastro').its('response.statusCode').should('eq', 201);
        cy.contains('h1', 'Serverest Store').should('be.visible');
    });

    it('Realizando um cadastro com dados existentes', () => {
        cy.get('[data-testid=cadastrar]').click();
        cy.contains(".font-robot", "Cadastro");
        cy.get('[data-testid=nome]').type("Felipe");
        cy.get('[data-testid=email]').type("teste@gmail.com");
        cy.get('[data-testid=password]').type("123456");
        cy.get('[data-testid=cadastrar]').click();
        cy.contains('span', 'Este email já está sendo usado').should('be.visible');
    });
});

function preencherCadastro() {
    const email = `teste_${Date.now()}@gmail.com`;
    cy.get('[data-testid=nome]').type("Felipe");
    cy.get('[data-testid=email]').type(email);
    cy.get('[data-testid=password]').type("123456");
}