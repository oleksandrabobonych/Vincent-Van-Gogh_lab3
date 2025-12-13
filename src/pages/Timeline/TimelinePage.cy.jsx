import React from 'react'
import TimelinePage from './TimelinePage'
import { MemoryRouter } from 'react-router-dom'

describe('<TimelinePage />', () => {
  it('показує стан завантаження при старті', () => {
    cy.mount(
      <MemoryRouter>
        <TimelinePage />
      </MemoryRouter>
    )

    cy.contains('На Головну').should('exist')

    cy.contains('Хронологія життя Вінсента Ван Гога').should('exist')

    cy.contains('Завантаження...').should('be.visible')
  })
})