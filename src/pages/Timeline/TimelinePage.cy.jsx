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

    // Перевіряємо наявність кнопки "На Головну"
    cy.contains('На Головну').should('exist')

    // Перевіряємо заголовок сторінки
    cy.contains('Хронологія життя Вінсента Ван Гога').should('exist')

    // Перевіряємо, що з'явився індикатор завантаження
    cy.contains('Завантаження...').should('be.visible')
  })
})