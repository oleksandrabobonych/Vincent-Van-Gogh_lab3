describe('Навігація по сайту', () => {
  // Перед кожним тестом заходимо на головну
  beforeEach(() => {
    cy.visit('/') 
  })

  it('відображає головну сторінку', () => {
    cy.contains('Найвідоміші картини').should('be.visible')
    cy.contains('Нормальність — це асфальтована дорога').should('be.visible')
  })

  it('переходить на сторінку Таймлайну і назад', () => {
    // Шукаємо посилання в меню і клікаємо
    cy.get('nav').contains('Таймлайн').click()
    
    // Перевіряємо URL
    cy.url().should('include', '/timeline')
    cy.contains('Хронологія життя').should('be.visible')

    // Повертаємось на головну
    cy.contains('На Головну').click()
    cy.url().should('eq', Cypress.config().baseUrl + '/')
  })

  it('переходить на сторінку Деталей', () => {
    cy.get('nav').contains('Деталі').click()
    cy.url().should('include', '/details')
    cy.contains('Червоні виноградники').should('be.visible')
  })
})