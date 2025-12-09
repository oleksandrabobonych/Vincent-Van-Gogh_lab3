import React from 'react'
import GalleryPage from './GalleryPage'
import { MemoryRouter } from 'react-router-dom'

describe('<GalleryPage />', () => {
  it('рендериться без помилок (стан завантаження)', () => {
    cy.mount(
      <MemoryRouter>
        <GalleryPage />
      </MemoryRouter>
    )

    cy.contains('Завантаження...').should('be.visible')
  })
})