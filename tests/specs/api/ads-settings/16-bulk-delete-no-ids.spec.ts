import { test, expect, json, listAds } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إعدادات الإعلانات: DELETE /ads-settings-delete-all (من غير ids)
//  ids مطلوبة ➜ 422 ومفيش إعلان بيتمسح
// ============================================================
test.describe('API – Ads settings @api', () => {

    test('bulk delete without ids is rejected with 422', async ({ api }) => {
        const before = (await listAds(api)).length;

        const res = await api.delete('/ads-settings-delete-all', { ids: [] }, { label: 'DELETE selected ads (no ids)' });
        expect(res.status()).toBe(422);
        expect((await listAds(api)).length, 'Ads were deleted').toBe(before);
    });
});
