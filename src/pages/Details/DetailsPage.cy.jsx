import React from 'react'
import DetailsPage from './DetailsPage'
import { MemoryRouter } from 'react-router-dom'

describe('<DetailsPage />', () => {
  it('відображає деталі картини', () => {
    // Обгортаємо в MemoryRouter, бо на сторінці є кнопка "Назад" (Link)
    cy.mount(
      <MemoryRouter>
        <DetailsPage />
      </MemoryRouter>
    )

    // Перевіряємо, чи є заголовок картини
    cy.contains('Червоні виноградники в Арлі').should('be.visible')
    
    // Перевіряємо, чи є зображення
    cy.get('img').should('have.attr', 'alt', 'Червоні виноградники в Арлі')
    
    // Перевіряємо, чи є опис (частина тексту)
    cy.contains('Написана у 1888 році').should('be.visible')
  })
})