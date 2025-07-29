import { LoginSelectors as s } from "@selectors/login";

export class LoginPage {
  visit() {
    cy.visit("/login");
  }

  startSignup(name: string, email: string) {
    cy.get(s.newUserName).clear().type(name);
    cy.get(s.newUserEmail).clear().type(email);
    cy.get(s.signupButton).click();
  }

  assertEmailAlreadyExists() {
    cy.get(s.emailAlreadyExists).should("be.visible");
  }
}