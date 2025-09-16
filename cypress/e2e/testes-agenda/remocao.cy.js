describe('testando a remoção de contato', () => {
    it('removendo um contato na lista', () => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
        cy.get(':nth-child(4) > .sc-gueYoa > .delete').click()
    })
})