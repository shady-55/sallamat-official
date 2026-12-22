import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الإحصائيات: من غير token
//  endpoints الإحصائيات لازم ترجّع 401 من غير Authorization
// ============================================================
test.describe('API – Statistics @api', () => {

    for (const path of ['/statistics/summary', '/statistics/orders', '/statistics/cart', '/statistics/charts-cart-revenue', '/statistics/report-campaign']) {
        test(`${path} requires a token (401)`, async ({ api }) => {
            expect((await api.withoutToken().get(path, { label: `GET ${path} (no token)` })).status()).toBe(401);
        });
    }
});
