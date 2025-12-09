import React from 'react'
import TimelineItem from './TimelineItem'

describe('<TimelineItem />', () => {
  const mockItem = {
    year: "1888",
    description: "Написав відомі соняшники в Арлі."
  }

  it('відображає рік та опис події', () => {
    cy.mount(
        <TimelineItem year={mockItem.year} description={mockItem.description} />
    )

    // Перевіряємо, чи відображається рік
    cy.contains(mockItem.year).should('be.visible')
    
    // Перевіряємо, чи відображається опис
    cy.contains(mockItem.description).should('be.visible')
  })

  it('додає клас для останнього елемента (якщо є логіка isLast)', () => {
    // Якщо у вас в компоненті є логіка для isLast, перевіримо і її
    cy.mount(
        <TimelineItem year="1890" description="Кінець" isLast={true} />
    )
    // Тут можна перевірити специфічний клас або стиль, якщо він змінюється
    // Наприклад: cy.get('div').should('have.class', 'last-item')
    // Якщо візуально нічого не змінюється в DOM, цей тест можна пропустити.
  })
})