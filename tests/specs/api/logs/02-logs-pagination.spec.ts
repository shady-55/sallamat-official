import { test, expect, json, firstCustomerId } from '../../../fixtures/api.fixture';

// ============================================================
//  API – سجل العميل: paginate
//  paginate=1 ➜ سجل واحد بالكتير في الصفحة و per_page = 1
// ============================================================
test.describe('API – Logs @api', () => {

    test('customer logs respect paginate', async ({ api }) => {
        const id = await firstCustomerId(api);
        const res = await api.get(`/logs/${id}`, { params: { paginate: 1 } });
        expect(res.status()).toBe(200);
        const page = (await json(res)).data.logs.data;
        expect(Number(page.per_page)).toBe(1);
        expect(page.data.length).toBeLessThanOrEqual(1);
        expect(page.last_page).toBe(Math.max(1, page.total));
    });
});
