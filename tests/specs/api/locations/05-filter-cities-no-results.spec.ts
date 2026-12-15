import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – المدن: بحث مالوش نتايج ➜ 200 وليستة فاضية
// ============================================================
test.describe('API – Locations @api', () => {

    test('filter cities with no match returns an empty list', async ({ api }) => {
        const res = await api.get('/cities', { params: { 'filter[name]': `zzqq${Date.now()}` } });
        expect(res.status()).toBe(200);
        const { data, pagination } = (await json(res)).data;
        expect(data).toEqual([]);
        expect(pagination.total_items).toBe(0);
    });
});
