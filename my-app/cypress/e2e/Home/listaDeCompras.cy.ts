describe('Lista de Compras', () => {
    beforeEach(() => {
        cy.session('usuario-logado', () => {
            cy.login();
        });
        cy.visit('https://front.serverest.dev/home');
        cy.get("[data-testid=adicionarNaLista]").first().click();
    })

    it('Verificando se o item foi adicionado a lista de compra', () => {
        cy.get("[data-testid=shopping-cart-product-name]")
            .should("have.text", "Produto:Intelligent Plastic Chips");
    });

    it('Aumentando a quantidade do produto', () => {
        cy.contains(".col-3", "1");
        cy.contains("p", "Preço R$191");
        cy.get("[data-testid=product-increase-quantity]").click();
        cy.contains(".col-3", "2");
        cy.contains("p", "Preço R$382");
    });

    it('Limpando lista de compras', () => {
        cy.get("[data-testid=limparLista").click();
        cy.get("[data-testid=shopping-cart-empty-message]")
            .should("have.text", "Seu carrinho está vazio")
            .should("be.visible")
    });
});
//dddd