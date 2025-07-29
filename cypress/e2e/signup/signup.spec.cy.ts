import { LoginPage } from "@pages/LoginPage";
import { HomePage } from "@pages/HomePage";
import { buildUniqueEmail, buildSignupData } from "@factories/userFactory";

describe("Cadastro de usuário - Automation Exercise", () => {
  let fixtureUser: any;

  before(() => {
    cy.fixture("users/validUser.json").then((data) => {
      fixtureUser = data;
    });
  });

  it("Deve cadastrar um usuário com sucesso", () => {
    const email = buildUniqueEmail("adam");
    const data = buildSignupData(fixtureUser);

    cy.signupNewUser(fixtureUser.name, email, data);
  });

  it("Deve exibir erro ao tentar cadastrar com e-mail já existente", () => {
    const login = new LoginPage();
    const emailJaExistente = "test@test.com"; // coloque um email que você já criou antes

    login.visit();
    login.startSignup("Usuário Existente", emailJaExistente);
    login.assertEmailAlreadyExists();
  });

  it("Fluxo completo: cadastrar, validar login e deletar conta", () => {
    const email = buildUniqueEmail("adam.full");
    const data = buildSignupData(fixtureUser);
    const home = new HomePage();

    cy.signupNewUser(fixtureUser.name, email, data);
    home.deleteAccount();
  });
});