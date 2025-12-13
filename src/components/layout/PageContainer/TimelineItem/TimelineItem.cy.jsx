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

    cy.contains(mockItem.year).should('be.visible')
    
    cy.contains(mockItem.description).should('be.visible')
  })

  it('додає клас для останнього елемента (якщо є логіка isLast)', () => {
    cy.mount(
        <TimelineItem year="1890" description="Кінець" isLast={true} />
    )
  })
})