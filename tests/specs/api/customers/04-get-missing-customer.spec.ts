import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – العملاء: GET /customers/{id} (عميل مش موجود)
//  id مش موجود ➜ 404 (مش 500)
// ============================================================
test.describe('API – Customers @api', () => {

    test('get a customer that does not exist returns 404', async ({ api }) => {
        const res = await api.get('/customers/999999999', { label: 'GET missing customer' });
        expect(res.status()).toBe(404);
    });
});
