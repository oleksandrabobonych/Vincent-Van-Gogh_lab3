import React from 'react'
import LoginPage from './LoginPage'
import { MemoryRouter } from 'react-router-dom'

describe('<LoginPage />', () => {
  it('відображає форму входу', () => {
    cy.mount(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    )

    // Перевіряємо заголовок
    cy.contains('Вхід').should('be.visible')

    // Перевіряємо наявність полів вводу
    cy.get('input[type="email"]').should('exist')
    cy.get('input[type="password"]').should('exist')

    // Перевіряємо наявність кнопки (вона може бути disabled через завантаження, тому просто перевіряємо, що вона є)
    cy.get('button').should('exist')
    
    // Перевіряємо посилання на реєстрацію
    cy.contains('Зареєструватися').should('be.visible')
  })
})