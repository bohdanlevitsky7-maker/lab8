describe('Cypress UI', () => {

  it('Open homepage', () => {
    cy.visit('https://automationexercise.com/')
    cy.title().should('include', 'Automation')
  })

  it('Open products', () => {
    cy.visit('https://automationexercise.com/')
    cy.get('a[href="/products"]').click()
    cy.url().should('include', 'products')
  })

  it('Products visible', () => {
    cy.visit('https://automationexercise.com/products')
    cy.get('.features_items').should('be.visible')
  })

})