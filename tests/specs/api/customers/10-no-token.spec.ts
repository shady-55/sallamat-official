import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – العملاء: من غير token
//  endpoints العملاء لازم ترجّع 401 من غير Authorization
// ============================================================
test.describe('API – Customers @api', () => {

    test('customers endpoints require a token (401)', async ({ api }) => {
        const anon = api.withoutToken();
        expect((await anon.get('/customers', { label: 'GET customers (no token)' })).status()).toBe(401);
        expect((await anon.get('/customers/black/list', { label: 'GET blacklist (no token)' })).status()).toBe(401);
    });
});
