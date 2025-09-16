describe('testando a alteração de contato', () => {
   it('alterando contato na lista', () => {
          cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
          cy.get(':nth-child(7) > .sc-gueYoa > .edit').click()
          cy.get('input[placeholder="Nome"]').clear()
          cy.get('input[placeholder="Nome"]').type('Ana Clara')

          cy.get('input[placeholder="E-mail"]').clear()
          cy.get('input[placeholder="E-mail"]').type('Ana@clara.com')
          
          cy.get('input[placeholder="Telefone"]').clear()
          cy.get('input[placeholder="Telefone"]').type('11987654321')
          cy.get('.alterar').click()
        })
    })
