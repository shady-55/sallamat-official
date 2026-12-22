import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – تعديل البروفايل: قيم غلط
//  blacklist_active غير 0/1 ومدينة مش موجودة ➜ 422 ومفيش حاجة بتتغير
// ============================================================
test.describe('API – Authentication @api', () => {

    const cases: Array<[string, Record<string, unknown>, RegExp]> = [
        ['blacklist_active = 5', { blacklist_active: 5 }, /القائمة السوداء/],
        ['missing city', { city_id: 99999999 }, /المدينة/],
    ];

    for (const [name, data, msg] of cases) {
        test(`update profile rejects ${name} (422)`, async ({ api }) => {
            const before = (await json(await api.get('/auth/merchant/show', { label: 'GET show (before)' }))).data;
            const res = await api.post('/auth/merchant/update', data, { label: `POST update (${name})` });
            expect(res.status()).toBe(422);
            expect((await json(res)).msg).toMatch(msg);

            const after = (await json(await api.get('/auth/merchant/show', { label: 'GET show (after)' }))).data;
            expect(after.blacklist_active).toBe(before.blacklist_active);
            expect(after.city_id).toBe(before.city_id);
        });
    }
});
