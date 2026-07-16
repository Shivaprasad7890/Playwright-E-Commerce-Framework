import { Page } from "@playwright/test";
import { BasePage } from "../../core/BasePage";

export class MyAccountPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // Objects repository
  private readonly myAccountText = this.page.getByRole("heading", {
    name: "My account",
    level: 1,
  });

  private readonly addMyFirstAddressLink = this.page.getByRole("link", {
    name: "Add my first address",
  });

  async getMyAccountText(): Promise<string> {
    return (await this.myAccountText.textContent()) ?? "";
  }

  async openAddMyFirstAddress(): Promise<void> {
    await this.addMyFirstAddressLink.click();
  }
}
