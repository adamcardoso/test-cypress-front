import { SignupSelectors as s } from "@selectors/signup";

export interface SignupData {
  password: string;
  dayOfBirth: string;
  monthOfBirth: string;
  yearOfBirth: string;
  firstName: string;
  lastName: string;
  company: string;
  address1: string;
  address2?: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
}

export class SignupPage {
  fillForm(data: SignupData) {
    cy.get(s.titleMr).check();
    cy.get(s.password).type(data.password);

    cy.get(s.days).select(data.dayOfBirth);
    cy.get(s.months).select(data.monthOfBirth);
    cy.get(s.years).select(data.yearOfBirth);

    cy.get(s.newsletter).check();
    cy.get(s.offers).check();

    cy.get(s.firstName).type(data.firstName);
    cy.get(s.lastName).type(data.lastName);
    cy.get(s.company).type(data.company);
    cy.get(s.address1).type(data.address1);
    if (data.address2) cy.get(s.address2).type(data.address2);
    cy.get(s.country).select(data.country);
    cy.get(s.state).type(data.state);
    cy.get(s.city).type(data.city);
    cy.get(s.zipcode).type(data.zipcode);
    cy.get(s.mobileNumber).type(data.mobileNumber);
  }

  submit() {
    cy.get(s.createAccountButton).click();
  }

  assertAccountCreated() {
    cy.get(s.accountCreatedTitle)
      .should("be.visible")
      .and("contain.text", "Account Created!");
    cy.get(s.continueButton).click();
  }
}