import React from 'react'
import PaintingModal from './PaintingModal'

describe('<PaintingModal />', () => {
  const mockPainting = {
    title: "TEST TITLE",
    description: "TEST DESCRIPTION",
    src: "test.jpg", 
    year: "2024"
  }

  it('відображає контент і закривається', () => {
    
    const onCloseSpy = cy.spy().as('onCloseSpy')

    
    cy.mount(
      <PaintingModal 
        painting={mockPainting} 
        onClose={onCloseSpy} 
      />
    )

    cy.contains('TEST TITLE').should('exist')

    cy.get('button').click({ force: true })
    
    cy.get('@onCloseSpy').should('have.been.called')
  })
})
