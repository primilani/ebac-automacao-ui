
describe('Funcionalidade: Fazer fluxo de login', () => {

    beforeEach(() => {
        cy.visit('index.html')
    });

    //Cenário positivo
    it('Deve fazer login com secesso', () => {
        cy.get('#account-link > span').click()
        cy.get('#email').type('teste@gmail.com')
        cy.get('#password').type('teste@123')
        cy.get('#login-btn').click()
    //Esperado
        cy.url().should('include', 'dashboard')
    });

    //Cenario Negativo
    it('Não deve logar se o email estiver errado', () => {
        cy.get('#account-link > span').click()
        cy.get('#email').type('teste@mail.com')
        cy.get('#password').type('teste@123')
        cy.get('#login-btn').click()
    //Esperado
        cy.get('#alert-container').should('contain', 'Email ou senha incorretos.')
    })
});