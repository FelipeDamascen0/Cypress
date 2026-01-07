describe('Home', () => {
    beforeEach(() => {
        cy.session('usuario-logado', () => {
            cy.login();
        });
        cy.visit('https://front.serverest.dev/home');
    })

    it('Deve acessar a home logado', () => {
        cy.contains('h1', 'Serverest Store').should('be.visible')
    })

    it('Pesquisar produto', () => {
        cy.get('[data-testid=pesquisar]').type("Produto QA Generic ");
        cy.get('[data-testid=botaoPesquisar]').click();
        cy.get('section.espacamento')
            .children('div')
            .should('have.length', 1)
            .should('have.class', 'card')
    });

    it('Detalhes de produto', () => {
        cy.contains(".card-link", "Detalhes").click();
        cy.contains("h1", "Detalhes do produto");
    });
})
