describe('Авторизація (E2E)', () => {
  

  Cypress.on('uncaught:exception', (err, runnable) => {
    return false
  })

  beforeEach(() => {
    cy.visit('/login')
  })

  it('Сценарій: Невдалий вхід', () => {
    
    cy.get('input[type="email"]').should('be.visible').clear().type('fake@user.com')
    cy.get('input[type="password"]').should('be.visible').clear().type('wrongpassword')
    
    
    cy.get('button').contains('Увійти').click({ force: true })

    
    cy.contains('Невірний логін або пароль', { timeout: 10000 }).should('be.visible')
  })

  it('Сценарій: Успішний вхід', () => {
  
    const email = 'test@example.com'
    const password = '123456'

    cy.get('input[type="email"]').clear().type(email)
    cy.get('input[type="password"]').clear().type(password)
    
    cy.get('button').contains('Увійти').click({ force: true })

   
   
    cy.contains('Вітаємо!', { timeout: 15000 }).should('be.visible')
    
    
    cy.contains('Вийти з акаунту').click({ force: true })
    
   
    cy.contains('Вхід').should('be.visible')
  })
})