import type { Page } from "@playwright/test";

/*
1) abstract: Because BasePage is not a real page in the application and should never be instantiated.
2) protected constructor: Only Subclasses of the class should access the constructor.
3) protected readonly page: Page: The page property is declared as protected and readonly.
   - protected: The page property can only be accessed within the BasePage class and its subclasses.
   - readonly: The page property can only be assigned a value once, typically in the constructor, 
               and cannot be modified afterward. The page instance should remain the same for the lifetime of that page object.
*/

export abstract class BasePage {
  protected constructor(protected readonly page: Page) {}
}
