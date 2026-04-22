import { expect } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config();

const locators = {
    username: '#userName',
    password: '#password',
}

export class LoginPage {
    constructor(page) {
        this.page = page;
    }

    async login() {

        await this.page.goto('https://demoqa.com/login');

        await this.page.fill(locators.username, process.env.USERNAME);
        await this.page.fill(locators.password, process.env.PASSWORD);

        await this.page.click('#login');

        await expect(this.page).toHaveURL('https://demoqa.com/profile');
    }

}