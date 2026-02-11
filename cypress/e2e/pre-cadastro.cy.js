describe('Funcionalidade: Pré cadastro no hub de leitura', () => {

  beforeEach(() => {
    cy.visit('register.html')
  });

  // Cenario Positivo
  it('Deve fazer o pré cadastro com sucesso', () => {
    let email = `teste${Date.now()}@teste.com` // variavel para geral um numero aleatoriamente
    cy.get('#name').type('Emanuel Rocha')
    cy.get('#email').type(email)
    cy.get('#phone').type('51999990067')
    cy.get('#password').type('Senha@123')
    cy.get('#confirm-password').type('Senha@123')
    cy.get('#terms-agreement').check() // Tambem da certo com 'Click'
    cy.get('#register-btn').click()
  // Rsultado esperado
    cy.url().should('include', 'dashboard')
  });

  // Cenario Negativo
  it('Não deve permitir nome em branco', () => {
    cy.get('#email').type('123@teste.com')
    cy.get('#phone').type('51999990067')
    cy.get('#password').type('Senha@123')
    cy.get('#confirm-password').type('Senha@123')
    cy.get('#terms-agreement').check() // Tambem da certo com 'Click'
    cy.get('#register-btn').click()
  // Esperado
    cy.get(':nth-child(1) > .invalid-feedback').should('contain', 'Nome deve ter pelo menos 2 caracteres')
  });

  it('Não deve permitir nome com menos de 2 caracteres', () => {
    cy.get('#name').type('E')
    cy.get('#email').type('123@teste.com')
    cy.get('#phone').type('51999990067')
    cy.get('#password').type('Senha@123')
    cy.get('#confirm-password').type('Senha@123')
    cy.get('#terms-agreement').check()
    cy.get('#register-btn').click()
  // Esperado
    cy.get(':nth-child(1) > .invalid-feedback').should('contain', 'Nome deve ter pelo menos 2 caracteres')
  });

  // BUG
  it('Não deve permitir nome com caracteres especial', () => {
    let email = `teste${Date.now()}@teste.com`
    cy.get('#name').type('#Lu!z@')
    cy.get('#email').type(email)
    cy.get('#phone').type('51999990067')
    cy.get('#password').type('Senha@123')
    cy.get('#confirm-password').type('Senha@123')
    cy.get('#terms-agreement').check()
    cy.get('#register-btn').click()
  });
});