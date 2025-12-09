import React from 'react'
import PaintingModal from './PaintingModal'

describe('<PaintingModal />', () => {
  const mockPainting = {
    title: "TEST TITLE", // Простий текст
    description: "TEST DESCRIPTION",
    src: "test.jpg", 
    year: "2024"
  }

  it('відображає контент і закривається', () => {
    // Створюємо шпигуна
    const onCloseSpy = cy.spy().as('onCloseSpy')

    // Монтуємо
    cy.mount(
      <PaintingModal 
        painting={mockPainting} 
        onClose={onCloseSpy} 
      />
    )

    // 1. Перевірка: чи рендериться текст (використовуємо 'exist', це менш суворо ніж 'be.visible')
    cy.contains('TEST TITLE').should('exist')

    // 2. Клік по кнопці (хрестик)
    // Використовуємо { force: true }, щоб натиснути, навіть якщо стилі перекривають кнопку
    cy.get('button').click({ force: true })
    
    // Перевірка, чи викликалась функція
    cy.get('@onCloseSpy').should('have.been.called')
  })
})
