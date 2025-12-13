import React from 'react'
import PaintingCard from './PaintingCard'

describe('<PaintingCard />', () => {
  const mockProps = {
    title: "Зоряна ніч",
    imageSrc: "/src/assets/images/starry_night.jpg" 
  }

  it('відображає картинку та заголовок', () => {
    cy.mount(<PaintingCard title={mockProps.title} imageSrc={mockProps.imageSrc} />)

    cy.contains(mockProps.title).should('be.visible')
    
    cy.get('img')
      .should('be.visible')
      .and('have.attr', 'src', mockProps.imageSrc)
  })
})