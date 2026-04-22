import { test } from '@playwright/test';
import { LoginPage } from '../../pages/ui/LoginPage';
import { BookStore } from '../../pages/ui/BookStorePage';

test.describe('Book Store UI Flow', () => {

  test('Search and validate book, save details, logout', async ({ page }) => {

    const loginPageObj = new LoginPage(page);
    await loginPageObj.login();

    const bookPageObj = new BookStore(page);
    await bookPageObj.performBookStoreFlow();

  });

});
