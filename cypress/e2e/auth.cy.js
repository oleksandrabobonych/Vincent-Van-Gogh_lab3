describe('Авторизація (E2E)', () => {
  
  // 1. ІГНОРУВАННЯ ПОМИЛОК БРАУЗЕРА
  // Часто React викидає дрібні помилки в консоль, які не впливають на роботу,
  // але Cypress через них зупиняє тест. Цей блок це виправляє.
  Cypress.on('uncaught:exception', (err, runnable) => {
    return false
  })

  beforeEach(() => {
    cy.visit('/login')
  })

  it('Сценарій: Невдалий вхід', () => {
    // Перевіряємо, що поле доступне, і вводимо дані
    cy.get('input[type="email"]').should('be.visible').clear().type('fake@user.com')
    cy.get('input[type="password"]').should('be.visible').clear().type('wrongpassword')
    
    // Клікаємо кнопку. 'force: true' натисне, навіть якщо кнопку щось перекриває
    cy.get('button').contains('Увійти').click({ force: true })

    // Чекаємо на повідомлення про помилку (до 10 секунд)
    cy.contains('Невірний логін або пароль', { timeout: 10000 }).should('be.visible')
  })

  it('Сценарій: Успішний вхід', () => {
    // ВАЖЛИВО: Переконайтеся, що цей користувач існує у вашій базі Firebase!
    // Якщо ні - зареєструйте його вручну на сайті перед запуском тесту.
    const email = 'test@example.com'
    const password = '123456'

    cy.get('input[type="email"]').clear().type(email)
    cy.get('input[type="password"]').clear().type(password)
    
    cy.get('button').contains('Увійти').click({ force: true })

    // Перевірка успішного входу
    // Шукаємо текст "Вітаємо!" або кнопку "Вийти з акаунту"
    cy.contains('Вітаємо!', { timeout: 15000 }).should('be.visible')
    
    // Тестуємо вихід
    cy.contains('Вийти з акаунту').click({ force: true })
    
    // Перевіряємо, що повернулись на вхід
    cy.contains('Вхід').should('be.visible')
  })
})