import React from 'react'
import DetailsPage from './DetailsPage'
import { MemoryRouter } from 'react-router-dom'

describe('<DetailsPage />', () => {
  it('відображає деталі картини', () => {
    cy.mount(
      <MemoryRouter>
        <DetailsPage />
      </MemoryRouter>
    )

    cy.contains('Червоні виноградники в Арлі').should('be.visible')
    
    cy.get('img').should('have.attr', 'alt', 'Червоні виноградники в Арлі')
    
    cy.contains('Написана у 1888 році').should('be.visible')
  })
})