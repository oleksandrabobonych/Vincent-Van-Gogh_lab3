import React from 'react'
import PageContainer from './PageContainer'

describe('<PageContainer />', () => {
  it('відображає дочірні елементи (children)', () => {
    const testText = "Це тестовий контент"
    
    // Передаємо <div> з текстом всередину PageContainer
    cy.mount(
      <PageContainer>
        <div>{testText}</div>
      </PageContainer>
    )

    // Перевіряємо, чи текст з'явився на екрані
    cy.contains(testText).should('be.visible')
  })
})