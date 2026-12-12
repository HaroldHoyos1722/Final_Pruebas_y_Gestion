
import { test as base, expect, type Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

type MyFixtures = {
    user: {
        email: string;
        password: string;
    };
    abrirPagina: void;
    login: void;
};


export const test = base.extend<MyFixtures>({
    user: async ({ }, use) => {
        await use({
            email: 'haroldhoyos17@gmail.com',
            password: 'Estoyprobando01$',
        });
    },
    login: [async ({ page, user }, use) => {
        const loginPage = new LoginPage(page);

        await loginPage.goto();
        await loginPage.login(user.email, user.password);

        await use();
    }, { auto: true }],
    abrirPagina: async ({ page }, use) => {
        await page.goto('/');

        await use();
    },
});

export { expect };
