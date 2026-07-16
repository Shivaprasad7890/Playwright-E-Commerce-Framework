import { test as base, expect } from "@playwright/test";

import { LoginPage } from "../pages/authentication/LoginPage";
import { MyAccountPage } from "../pages/account/MyAccountPage";

type ApplicationFixtures = {
  loginPage: LoginPage;
  myAccountPage: MyAccountPage;
};

export const test = base.extend<ApplicationFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    console.log("LoginPage instance created ...");
    await use(loginPage);
  },

  myAccountPage: async ({ page }, use) => {
    const myAccountPage = new MyAccountPage(page);
    console.log("MyAccountPage instance created ...");
    await use(myAccountPage);
  },
});

export { expect };
