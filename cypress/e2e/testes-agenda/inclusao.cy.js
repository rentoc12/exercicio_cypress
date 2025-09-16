describe('testando a inclusão de contato', () => {
    it('inserir um contato na lista', () => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
        cy.get('input[placeholder="Nome"]').type('Maria')
        cy.get('input[placeholder="E-mail"]').type('Maria@maria.com')
        cy.get('input[placeholder="Telefone"]').type('Maria')
        cy.get('.adicionar').click()
    })
})