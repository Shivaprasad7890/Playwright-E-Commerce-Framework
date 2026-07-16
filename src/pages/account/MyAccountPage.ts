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

  private readonly myCreditSlipsLink = this.page.getByRole("link", {
    name: "Credit slips",
  });

  private readonly myAddressesLink = this.page.getByRole("link", {
    name: "Addresses",
  });

  private readonly myPersonalInformationLink = this.page.getByRole("link", {
    name: "Information",
  });

  async getMyAccountText(): Promise<string> {
    return (await this.myAccountText.textContent()) ?? "";
  }

  async openAddMyFirstAddress(): Promise<void> {
    await this.addMyFirstAddressLink.click();
  }

  async openMyCreditSlips(): Promise<void> {
    await this.myCreditSlipsLink.click();
  }

  async openMyAddresses(): Promise<void> {
    await this.myAddressesLink.click();
  }

  async openMyPersonalInformation(): Promise<void> {
    await this.myPersonalInformationLink.click();
  }

}
