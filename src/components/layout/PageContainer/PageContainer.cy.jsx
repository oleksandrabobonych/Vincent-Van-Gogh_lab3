import React from 'react'
import PageContainer from './PageContainer'

describe('<PageContainer />', () => {
  it('відображає дочірні елементи (children)', () => {
    const testText = "Це тестовий контент"
    
    cy.mount(
      <PageContainer>
        <div>{testText}</div>
      </PageContainer>
    )

    cy.contains(testText).should('be.visible')
  })
})