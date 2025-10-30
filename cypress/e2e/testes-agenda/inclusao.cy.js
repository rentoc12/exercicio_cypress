describe('Agenda de Contatos', () => {
  beforeEach(() => {
    cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
  })

  it('Adicionando um novo contato', () => {
    cy.get('input[placeholder="Nome"]').type('Maria')
    cy.get('input[placeholder="E-mail"]').type('Maria@teste.com')
    cy.get('input[placeholder="Telefone"]').type('11912345678')

    cy.get('button[type="submit"]').click()

    cy.contains('Maria').should('exist')
    cy.contains('Maria@teste.com').should('exist')
    cy.contains('11912345678').should('exist')
  })

it('Deve editar um contato existente', () => {
  cy.contains('Maria').should('exist')

  cy.contains('Maria')
    .closest('.contato')    // sobe até o container principal do contato
    .find('button.edit')    // encontra o botão Editar dentro dele
    .click()

  cy.get('input[placeholder="Telefone"]').clear().type('11987654321')
  cy.get('button[type="submit"]').click()

  // Verifica se o novo telefone aparece e o antigo sumiu
  cy.contains('11987654321', { timeout: 6000 }).should('exist')
  cy.contains('11912345678').should('not.exist')
})

it('Deve excluir um contato', () => {
  cy.contains('Maria').should('exist')

  cy.contains('Maria')
    .closest('.contato')     // sobe até o mesmo container
    .find('button.delete')   // clica no botão Deletar correto
    .click()

  cy.contains('Maria').should('not.exist')
  cy.contains('Maria@teste.com').should('not.exist')
  cy.contains('11987654321').should('not.exist')
})

})



