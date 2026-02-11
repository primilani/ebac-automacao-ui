describe('Funcionalidade: Fazer fluxo de login', () => {

    beforeEach(() => {
        cy.visit('catalog.html')
    });
    //Cenario Positivo
    it('Deve filtrar e exibir apenas os livros da categoria Fantasia', () => {
        cy.get('#category-filter').select(3)
    //Esperado
        cy.get('.col-12 > .alert').should('contain', 'Categoria: Fantasia')
    });

    //Cenario Negativo
    it('O filtro não pode ser diferente da categoria selecionada', () => {
        cy.get('#category-filter').select(11)
    //Esperado
        cy.get('.col-12 > .alert').should('contain', 'Categoria: Terror')
    });
});