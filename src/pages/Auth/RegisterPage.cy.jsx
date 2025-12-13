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

    cy.contains('Реєстрація').should('be.visible')

    cy.get('input[type="email"]').should('exist')
    cy.get('input[type="password"]').should('exist')

    cy.get('button').should('exist')
    
    
    cy.contains('Увійти').should('be.visible')
  })
})