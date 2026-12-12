import { test, expect } from '../fixtures/base';
import { ShopPage } from '../pages/ShopPage';

/*
test('Abrir la pagina', async ({ page, abrirPagina }) => {

});
*/

/*
test('Verificar login automatico', async () => {

});
*/

// CP-01: Verificar el ordenamiento de productos por precio ascendente.
test('Verificar ordenamiento de productos de menor a mayor precio', async ({ page }) => {
    const shopPage = new ShopPage(page);

    await shopPage.goto();
    await shopPage.sortByPriceAscending();
    await shopPage.verifyAscendingPrices();
});

// CP-02: Verificar el filtrado de productos por rango de precio.
test('Verificar filtrado de productos por rango de precio', async ({ page }) => {
    const shopPage = new ShopPage(page);

    await shopPage.goto();
    await shopPage.filterByPrice(10, 50);
    await shopPage.verifyPriceRange(10, 50);
});