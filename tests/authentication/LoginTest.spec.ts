import { test } from "../../src/fixtures/base.fixture";
import { expect } from "@playwright/test";

test.describe("Login Tests", () => {
  test(
    "TC_001_Verify that user is able to login with valid credentials",
    { tag: "@smoke" },
    async ({ loginPage, myAccountPage }) => {
      await loginPage.open();
      await loginPage.login("shivaprasad368@gmail.com", "Muruga@7890");
      // Add assertions to verify successful login
      const myAccountText = await myAccountPage.getMyAccountText();
      expect(myAccountText).toBe("My account");
      console.log(
        "User is successfully logged in and navigated to My Account page",
      );
    },
  );
});
