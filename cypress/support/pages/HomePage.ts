import { HomeSelectors as s } from "@selectors/home";

export class HomePage {
  assertLoggedIn(name: string) {
    cy.contains("a", `Logged in as ${name}`).should("be.visible");
  }

  deleteAccount() {
    cy.get(s.deleteAccountBtn).click();
    cy.contains("b", "Account Deleted!").should("be.visible");
  }

  logout() {
    cy.get(s.logoutBtn).click();
  }
}