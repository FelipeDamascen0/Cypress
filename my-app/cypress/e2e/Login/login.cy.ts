describe('Login', () => {
    beforeEach(() => {
        cy.intercept('POST', '/usuarios').as('cadastro');
        cy.visit("https://front.serverest.dev/login");
    });

    it('Relizando um login com credenciais validas', () => {
        cy.get('[data-testid=email]').type('teste@gmail.com');
        cy.get('[data-testid=senha]').type("123456");
        cy.get('[data-testid=entrar]').click();
        cy.contains('h1', 'Serverest Store').should('be.visible');
    });

    it('Relizando um login com credenciais invalidas', () => {
        cy.get('[data-testid=email]').type('tasdfsdvs222ad@gmail.com');
        cy.get('[data-testid=senha]').type("123456");
        cy.get('[data-testid=entrar]').click();
        cy.contains('span', 'Email e/ou senha inválidos').should('be.visible');
    });

    it('Relizando um login e logout', () => {
        cy.get('[data-testid=email]').type('teste@gmail.com');
        cy.get('[data-testid=senha]').type("123456");
        cy.get('[data-testid=entrar]').click();
        cy.contains('h1', 'Serverest Store').should('be.visible');
        cy.get("[data-testid=logout]").click();
         cy.contains('h1.font-robot', 'Login').should('be.visible');
    });
});
