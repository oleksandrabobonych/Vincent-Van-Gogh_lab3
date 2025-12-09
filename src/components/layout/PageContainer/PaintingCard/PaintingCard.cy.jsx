import React from 'react'
import PaintingCard from './PaintingCard'

describe('<PaintingCard />', () => {
  const mockProps = {
    title: "Зоряна ніч",
    imageSrc: "/src/assets/images/starry_night.jpg" // Шлях не обов'язково має бути робочим для тесту, головне перевірити атрибут
  }

  it('відображає картинку та заголовок', () => {
    cy.mount(<PaintingCard title={mockProps.title} imageSrc={mockProps.imageSrc} />)

    // Перевіряємо, чи є текст заголовка
    cy.contains(mockProps.title).should('be.visible')
    
    // Перевіряємо, чи є картинка з правильним посиланням
    cy.get('img')
      .should('be.visible')
      .and('have.attr', 'src', mockProps.imageSrc)
  })
})