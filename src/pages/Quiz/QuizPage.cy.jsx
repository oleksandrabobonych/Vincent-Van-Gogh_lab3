import React from 'react'
import QuizPage from './QuizPage'
import { MemoryRouter } from 'react-router-dom'

describe('<QuizPage />', () => {
  it('показує стан завантаження тесту', () => {
    cy.mount(
      <MemoryRouter>
        <QuizPage />
      </MemoryRouter>
    )

    // Перевіряємо посилання назад
    cy.contains('На Головну').should('exist')

    // Перевіряємо текст завантаження
    cy.contains('Завантаження тесту...').should('be.visible')
  })
})