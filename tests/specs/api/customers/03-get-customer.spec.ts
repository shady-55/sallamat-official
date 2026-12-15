import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – العملاء: GET /customers/{id}
//  تفاصيل عميل = نفس بياناته في الليست
// ============================================================
test.describe('API – Customers @api', () => {

    test('get customer by id', async ({ api }) => {
        const first = (await json(await api.get('/customers', { params: { paginate: 1 }, label: 'GET customers' }))).data.data[0];

        const res = await api.get(`/customers/${first.id}`, { label: 'GET customer' });
        expect(res.status()).toBe(200);
        const text = JSON.stringify(await json(res));
        expect(text).toContain(`"id":${first.id}`);
        expect(text).toContain(first.mobile);
    });
});
