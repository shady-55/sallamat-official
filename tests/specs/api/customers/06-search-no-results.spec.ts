import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – العملاء: GET /customers?filter[search]=… (مفيش نتايج)
//  نص مش موجود ➜ 200 وليست فاضية
// ============================================================
test.describe('API – Customers @api', () => {

    test('search with no match returns an empty list', async ({ api }) => {
        const res = await api.get('/customers', { params: { 'filter[search]': `no-such-customer-${Date.now()}` }, label: 'GET search no match' });
        expect(res.status()).toBe(200);
        const { data } = await json(res);
        expect(data.data).toEqual([]);
        expect(data.pagination.total_items).toBe(0);
    });
});
