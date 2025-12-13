import React from 'react'
import HomePage from './HomePage'
import { MemoryRouter } from 'react-router-dom'

describe('<HomePage />', () => {
  it('відображає головну сторінку коректно', () => {
    cy.mount(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    )

    cy.contains('Нормальність — це асфальтована дорога').should('be.visible')

    cy.contains('Логін').should('be.visible')
    cy.contains('Деталі').should('be.visible')
    cy.contains('Таймлайн').should('be.visible')
    cy.contains('Опитування').should('be.visible')

    cy.contains('Найвідоміші картини').should('be.visible')
    
    cy.get('img').should('have.attr', 'alt', 'Портрет Ван Гога')
  })
})