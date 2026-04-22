import { expect } from "@playwright/test";
import { writeToFile } from "../../utils/fileUtil";

const locators = {
    userName: '#userName-value',
    logoutButton: '#submit',
    bookStoreButton: '#gotoStore',
    bookNameInput: '#searchBox',
    tableRow: 'tbody tr',
    tableColumn: 'td',
    logoutBtn: '#submit',
}

export class BookStore {
    constructor(page) {
        this.page = page;
    }

    async validateLoginSuccess() {
        await expect(this.page.locator(locators.userName)).toBeVisible();
        await expect(this.page.getByRole('button', { name : 'Logout'})).toBeVisible();
    }

    async navigateToBookStorePage() {
        await this.page.locator(locators.bookStoreButton).click();
        await expect(this.page.locator(locators.bookNameInput)).toBeVisible();
    }

    async searchBook(bookName) {
        await this.page.fill(locators.bookNameInput, bookName);
    }

    async validateBookPresent(bookName) {
        await expect(this.page.locator(locators.tableRow).filter({ hasText: bookName })).toBeVisible();
    }

    async getBookDetails(bookName) {
        const row = this.page.locator(locators.tableRow).filter({ hasText: bookName });
      
        const title = await row.locator(locators.tableColumn).nth(1).textContent();
        const author = await row.locator(locators.tableColumn).nth(2).textContent();
        const publisher = await row.locator(locators.tableColumn).nth(3).textContent();
      
        return { title, author, publisher };
      }

    async logout() {
        await this.page.locator(locators.logoutBtn).click();
    }

    async performBookStoreFlow() {
        const bookName = "Learning JavaScript Design Patterns";

        await this.validateLoginSuccess();

        await this.navigateToBookStorePage();

        await this.searchBook(bookName);
    
        await this.validateBookPresent(bookName);

        const bookDetails = await this.getBookDetails();
        console.log(bookDetails);

        await writeToFile(bookDetails, 'book-details.json');

        await this.logout();
    }
}