import RegisterPage from '../../page_objects/RegisterPage';
import LoginPage from '../../page_objects/LoginPage';

describe('Serverest - Cenários Frontend (E2E)', () => {
  let dynamicEmail;

  beforeEach(() => {
    // Gera um email único para cada execução evitar conflitos
    dynamicEmail = `user_${Date.now()}@qa.com`;
  });

  it('Cenário 1: Cadastro de novo usuário administrador com sucesso', () => {
    RegisterPage.visit();
    RegisterPage.fillForm('Tester Automatizado', dynamicEmail, 'Senha@123');
    cy.get('[data-testid="checkbox"]').check(); // Define como Admin
    RegisterPage.submit();

    // Valida fluxo alternativo/sucesso: Redirecionamento e mensagem
    cy.url().should('include', '/admin/home');
    cy.get('.alert').should('contain', 'Cadastro realizado com sucesso');
  });

  it('Cenário 2: Login com sucesso (Fluxo Principal)', () => {
    // Pré-requisito: Cadastrar o usuário via API para isolar o teste de login
    cy.request('POST', 'https://serverest.dev', {
      nome: 'User Login Test',
      email: dynamicEmail,
      password: 'password123',
      administrador: 'true'
    });

    LoginPage.visit();
    LoginPage.login(dynamicEmail, 'password123');
    
    cy.url().should('include', '/admin/home');
    cy.get('h1').should('contain', 'Bem-vindo');
  });

  it('Cenário 3: Validação de erro ao tentar logar com senha inválida (Cenário Alternativo)', () => {
    // Pré-requisito: Cadastrar usuário
    cy.request('POST', 'https://serverest.dev', {
      nome: 'User Erro Test',
      email: dynamicEmail,
      password: 'password123',
      administrador: 'true'
    });

    LoginPage.visit();
    LoginPage.login(dynamicEmail, 'ERRADA123'); // Senha incorreta

    // Validação do cenário alternativo de falha tratada
    cy.get('.alert').should('be.visible')
      .and('contain', 'Email e/ou senha inválidos');
  });
});