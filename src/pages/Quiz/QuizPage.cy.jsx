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

    cy.contains('На Головну').should('exist')

    cy.contains('Завантаження тесту...').should('be.visible')
  })
})