import React from 'react'
import HomePage from './HomePage'
import { MemoryRouter } from 'react-router-dom'

describe('<HomePage />', () => {
  it('відображає головну сторінку коректно', () => {
    // Обгортаємо в Router, бо там багато <Link>
    cy.mount(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    )

    // Перевіряємо наявність цитати
    cy.contains('Нормальність — це асфальтована дорога').should('be.visible')

    // Перевіряємо наявність навігації
    cy.contains('Логін').should('be.visible')
    cy.contains('Деталі').should('be.visible')
    cy.contains('Таймлайн').should('be.visible')
    cy.contains('Опитування').should('be.visible')

    // Перевіряємо заголовок секції
    cy.contains('Найвідоміші картини').should('be.visible')
    
    // Перевіряємо наявність портрета (img)
    cy.get('img').should('have.attr', 'alt', 'Портрет Ван Гога')
  })
})