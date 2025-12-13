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

    cy.contains('Вхід').should('be.visible')

    cy.get('input[type="email"]').should('exist')
    cy.get('input[type="password"]').should('exist')

    cy.get('button').should('exist')
    
    cy.contains('Зареєструватися').should('be.visible')
  })
})