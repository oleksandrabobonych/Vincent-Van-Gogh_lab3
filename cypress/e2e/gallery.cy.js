describe('Галерея картин', () => {
  it('завантажує картини та відкриває модальне вікно', () => {
   
    cy.visit('/gallery')

    cy.contains('Завантаження...', { timeout: 10000 }).should('not.exist')

    cy.get('img').should('have.length.gt', 0) 

    cy.get('div[class*="cardWrapper"]').first().click()

  
    cy.get('button').contains('×').should('be.visible') 
    cy.get('img[class*="modalImage"]').should('be.visible')

    cy.get('button').contains('×').click()
    
    cy.get('img[class*="modalImage"]').should('not.exist')
  })
})