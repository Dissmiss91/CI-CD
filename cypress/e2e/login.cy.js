import LoginPage from '../pages/LoginPage'

describe('Login test', () => {
  beforeEach(() => {
    cy.fixture('credentials').then((data) => {
      cy.wrap(data).as('userData');
    });
  });

  it('[CRITICAL] Valid login', function() {
    LoginPage.visit();
    LoginPage.fillUsername(this.userData.username);
    LoginPage.fillPassword(this.userData.password);
    LoginPage.submit();

    // Esperar y verificar el mensaje
    cy.get('#mensaje', { timeout: 3000 })
      .should('be.visible')
      .and('contain.text', 'Bienvenido');
  });
});