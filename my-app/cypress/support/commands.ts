Cypress.Commands.add('login', () => {
  cy.visit('https://front.serverest.dev/login')
  cy.get('[data-testid=email]').type('teste@gmail.com')
  cy.get('[data-testid=senha]').type('123456')
  cy.get('[data-testid=entrar]').click()
  cy.contains('Serverest Store').should('be.visible')
})
