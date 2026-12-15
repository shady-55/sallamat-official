import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – العملاء: GET /customers/black/list
//  قايمة البلاك ليست بترجع عملاء is_blacklist = true بس
// ============================================================
test.describe('API – Customers @api', () => {

    test('blacklist returns only blacklisted customers', async ({ api }) => {
        const res = await api.get('/customers/black/list', { params: { paginate: 50 }, label: 'GET blacklist' });
        expect(res.status()).toBe(200);
        const body = await json(res);
        const rows: Array<{ id: number; is_blacklist: boolean }> = body.data?.data ?? [];
        expect(Array.isArray(rows), 'data.data is not an array').toBe(true);
        for (const c of rows) expect(c.is_blacklist, `Customer ${c.id} is not blacklisted`).toBe(true);
    });
});
