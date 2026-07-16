import { test as base, expect } from "@playwright/test";

import { LoginPage } from "../pages/authentication/LoginPage";
import { MyAccountPage } from "../pages/account/MyAccountPage";

type ApplicationFixtures = {
  loginPage: LoginPage;
  myAccountPage: MyAccountPage;
};

export const test = base.extend<ApplicationFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPageObject = new LoginPage(page);
    await loginPageObject.open();
    console.log("LoginPage instance created ...");
    await use(loginPageObject);
  },

  myAccountPage: async ({ page }, use) => {
    const myAccountPageObject = new MyAccountPage(page);
    console.log("MyAccountPage instance created ...");
    await use(myAccountPageObject);
  },
});

export { expect };
