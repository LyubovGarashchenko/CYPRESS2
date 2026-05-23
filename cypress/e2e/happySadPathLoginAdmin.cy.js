import login from "../fixtures/login.json";

describe("Авторизация админа", () => {
  beforeEach(() => {
    cy.visit("http://qamid.tmweb.ru/admin");
  });
  it("Happy path", () => {
    cy.login(login.email);
    cy.login(login.password);
    cy.contains("Управление залами").should("be.visible");
  });

  it("Sad path", () => {
    cy.login(login.wronEmail);
    cy.login(login.password);
    cy.contains("Ошибка авторизации!").should("be.visible");
  });
});
