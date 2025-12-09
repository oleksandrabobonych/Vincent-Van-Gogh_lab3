import React from 'react'
import RegisterPage from './RegisterPage'
import { MemoryRouter } from 'react-router-dom'

describe('<RegisterPage />', () => {
  it('відображає форму реєстрації', () => {
    cy.mount(
      <MemoryRouter>
        <RegisterPage />
      </MemoryRouter>
    )

    // Перевіряємо заголовок
    cy.contains('Реєстрація').should('be.visible')

    // Перевіряємо інпути
    cy.get('input[type="email"]').should('exist')
    cy.get('input[type="password"]').should('exist')

    // Перевіряємо кнопку
    cy.get('button').should('exist')
    
    // Перевіряємо посилання на вхід
    cy.contains('Увійти').should('be.visible')
  })
})