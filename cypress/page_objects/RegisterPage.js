class RegisterPage {
  visit() {
    cy.visit('https://serverest.dev');
  }

  fillForm(name, email, password) {
    cy.get('[data-testid="nome"]').type(name);
    cy.get('[data-testid="email"]').type(email);
    cy.get('[data-testid="password"]').type(password);
  }

  submit() {
    cy.get('[data-testid="cadastrar"]').click();
  }
}
export default new RegisterPage();