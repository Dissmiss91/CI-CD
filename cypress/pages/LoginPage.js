class LoginPage {
  visit() {
    cy.visit('/login.html');
  }

  fillUsername(user) {
    cy.get('[data-cy="username"]').type(user);
  }

  fillPassword(pass) {
    cy.get('[data-cy="password"]').type(pass);
  }

  submit() {
    cy.get('[data-cy="login-button"]').click();
  }
}

export default new LoginPage();
