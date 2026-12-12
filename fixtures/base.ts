
import { test as base, expect, type Page } from '@playwright/test';

type MyFixtures = {
    abrirPagina: void;
};


export const test = base.extend<MyFixtures>({
    abrirPagina: async ({ page }, use) => {
        await page.goto('/');

        await use();
    },
});

export { expect };
