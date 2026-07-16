import { Page } from "@playwright/test";
import { BasePage } from "../../core/BasePage";

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // Objects repository
  private readonly emailTextbox = this.page.locator("#email");

  private readonly passwordTextbox = this.page.getByRole("textbox", {
    name: "Password",
  });

  private readonly signInButton = this.page.locator("#SubmitLogin");

  private readonly registerLink = this.page.getByRole("link", {
    name: "Register",
  });

  private readonly forgotPasswordLink = this.page.getByTitle(
    "Recover your forgotten password",
  );

  private readonly loginErrorMessage = this.page.locator(".alert-danger");

  // Methods

  async open(): Promise<void> {
    await this.page.goto(
      "https://automationpractice.techwithjatin.com/login?back=my-account",
    );
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailTextbox.fill(email);
    await this.passwordTextbox.fill(password);
    await this.signInButton.click();
  }

  async openRegistration(): Promise<void> {
    await this.registerLink.click();
  }

  async openForgotPassword(): Promise<void> {
    await this.forgotPasswordLink.click();
  }

  async getErrorMessage(): Promise<string> {
    return (await this.loginErrorMessage.textContent()) ?? "";
  }
}
