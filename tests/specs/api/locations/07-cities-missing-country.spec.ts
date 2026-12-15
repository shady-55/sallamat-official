import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – مدن دولة مش موجودة ➜ ليستة فاضية
// ============================================================
test.describe('API – Locations @api', () => {

    test('cities of a missing country are empty', async ({ api }) => {
        const res = await api.get('/cities/999999');
        expect(res.status()).toBe(200);
        expect((await json(res)).data.data).toEqual([]);
    });
});
