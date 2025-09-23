describe('BugBank - Cadastro + Login', () => {
  it('Deve cadastrar e depois logar com sucesso', () => {
    cy.visit('https://bugbank.netlify.app/')

    const email = `adilson.${Date.now()}@gmail.com`
    const senha = 'Teste@123'

    // Abre formulário de cadastro
    cy.contains('Registrar').click()

    // Preenche cadastro
    cy.contains('Cadastrar')
      .closest('form')
      .within(() => {
    cy.get('input[placeholder="Informe seu e-mail"]').type(email, { force: true })
    cy.get('input[placeholder="Informe seu Nome"]').type('Adilson QA', { force: true })
    cy.get('input[placeholder="Informe sua senha"]').type(senha, { force: true })
    cy.get('input[placeholder="Informe a confirmação da senha"]').type(senha, { force: true })

    // Toggle saldo inicial
    cy.get('#toggleAddBalance').click({ force: true })
          
    // Finaliza cadastro
    cy.contains('Cadastrar').should('be.enabled').click({ force: true })

    })

    // Fecha modal de sucesso
    cy.contains('Fechar').click({ force: true })

    // Faz login com a conta criada
    cy.contains('Acessar')
      .closest('form')
      .within(() => {
    cy.get('input[placeholder="Informe seu e-mail"]').type(email, { force: true })
    cy.get('input[placeholder="Informe sua senha"]').type(senha, { force: true })
    cy.contains('Acessar').click()
      })

   // Transferência
    cy.get('#btn-TRANSFERÊNCIA')
      .should('be.visible')
      .click({ force: true })
    cy.get('[name="accountNumber"]')
      .type('482')
    cy.get('[name="digit"]')    
      .type('9')
    cy.get('[name="transferValue"]')
      .type('150')
    cy.get('[name="description"]')
      .type('Teste Adilson')
    cy.get('.style__ContainerButton-sc-1wsixal-0').click()
    cy.get('#btnCloseModal').click()
    cy.get('#btnBack').click()

    //Extrato
    cy.get('#btn-EXTRATO').click()

  })
})
