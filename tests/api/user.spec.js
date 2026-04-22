import { test } from '@playwright/test';
import { UserService } from '../../pages/api/UserService';


test('User API Flow', async ({ request }) => {
    const userService = new UserService(request);
    await userService.performUserFlow();
});