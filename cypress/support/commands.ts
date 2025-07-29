import { LoginPage } from "@pages/LoginPage";
import { SignupPage, SignupData } from "@pages/SignupPage";
import { HomePage } from "@pages/HomePage";

declare global {
  namespace Cypress {
    interface Chainable {
      signupNewUser(name: string, email: string, data: SignupData): Chainable<void>;
    }
  }
}

Cypress.Commands.add("signupNewUser", (name: string, email: string, data: SignupData) => {
  const login = new LoginPage();
  const signup = new SignupPage();
  const home = new HomePage();

  login.visit();
  login.startSignup(name, email);
  signup.fillForm(data);
  signup.submit();
  signup.assertAccountCreated();
  home.assertLoggedIn(name);
});