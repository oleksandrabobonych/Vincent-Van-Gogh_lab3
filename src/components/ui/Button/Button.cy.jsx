import React from 'react'
import Button from './Button'

describe('<Button />', () => {
  it('відображається з правильним текстом', () => {
    cy.mount(<Button>Натисни мене</Button>)
    cy.get('button').should('have.text', 'Натисни мене')
  })

  it('реагує на клік', () => {
    const onClickSpy = cy.spy().as('onClickSpy')
    cy.mount(<Button onClick={onClickSpy}>Клік</Button>)
    cy.get('button').click()
    cy.get('@onClickSpy').should('have.been.called')
  })
})