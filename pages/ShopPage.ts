import { Page, Locator, expect } from '@playwright/test';

export class ShopPage {
    readonly page: Page;
    readonly sortSelect: Locator;
    readonly productPrices: Locator;
    readonly minPriceSlider: Locator;
    readonly maxPriceSlider: Locator;

    constructor(page: Page) {
        this.page = page;
        this.sortSelect = page.getByTestId('sort');
        this.productPrices = page.getByTestId('product-price');
        this.minPriceSlider = page.getByRole('slider', {
            name: 'ngx-slider',
            exact: true,
        });

        this.maxPriceSlider = page.getByRole('slider', {
            name: 'ngx-slider-max',
            exact: true,
        });
    }

    async goto() {
        await this.page.goto('/');
    }

    async sortByPriceAscending() {
        await this.sortSelect.selectOption('price,asc');
    }

    async verifyAscendingPrices() {
        await expect(this.productPrices.nth(4)).toBeVisible();

        await expect.poll(async () => {
            const prices = (await this.productPrices.allTextContents())
                .slice(0, 5)
                .map(price => Number(price.replace('$', '').trim()));

            return prices.length === 5 &&
                prices.every((price, index) =>
                    index === 0 || price >= prices[index - 1]
                );
        }).toBe(true);
    }

    async filterByPrice(min: number, max: number) {
        await this.minPriceSlider.press('Home');

        for (let i = 0; i < min; i++) {
            await this.minPriceSlider.press('ArrowRight');
        }

        await this.maxPriceSlider.press('End');

        for (let i = 200; i > max; i--) {
            await this.maxPriceSlider.press('ArrowLeft');
        }

        await expect(this.minPriceSlider)
            .toHaveAttribute('aria-valuenow', String(min));

        await expect(this.maxPriceSlider)
            .toHaveAttribute('aria-valuenow', String(max));
    }

    async verifyPriceRange(min: number, max: number) {
        await expect(this.productPrices.first()).toBeVisible();

        await expect.poll(async () => {
            const prices = (await this.productPrices.allTextContents())
                .map(price => Number(price.replace('$', '').trim()));

            return prices.length > 0 &&
                prices.every(price => price >= min && price <= max);
        }).toBe(true);
    }
}

