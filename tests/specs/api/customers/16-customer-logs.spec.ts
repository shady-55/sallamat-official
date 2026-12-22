import { test, expect, json, firstCustomerId } from '../../../fixtures/api.fixture';

// ============================================================
//  API – العملاء: GET /customers/logs/{id}
//  سجل عميل موجود ➜ 200، وعميل مش موجود ➜ 404
// ============================================================
test.describe('API – Customers @api', () => {

    test('customer logs exist for a real customer and 404 for a missing one', async ({ api }) => {
        const res = await api.get(`/customers/logs/${await firstCustomerId(api)}`, { label: 'GET customer logs' });
        expect(res.status()).toBe(200);
        expect((await json(res)).key).toBe('success');

        expect((await api.get('/customers/logs/999999999', { label: 'GET missing customer logs' })).status()).toBe(404);
    });
});
