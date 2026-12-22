import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – العملاء: GET /customers?filter[search]=…
//  البحث برقم الموبايل بيرجّع العميل ده
// ============================================================
test.describe('API – Customers @api', () => {

    test('search customers by mobile', async ({ api }) => {
        const first = (await json(await api.get('/customers', { params: { paginate: 1 }, label: 'GET customers' }))).data.data[0];

        const res = await api.get('/customers', { params: { 'filter[search]': first.mobile, paginate: 50 }, label: 'GET search by mobile' });
        expect(res.status()).toBe(200);
        const rows: Array<{ id: number; mobile: string }> = (await json(res)).data.data;
        expect(rows.map((c) => c.id), `Customer ${first.id} not found by mobile ${first.mobile}`).toContain(first.id);
        for (const c of rows) expect(c.mobile).toContain(first.mobile);
    });
});
