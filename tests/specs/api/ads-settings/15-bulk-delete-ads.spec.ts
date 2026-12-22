import { test, expect, json, createAd, listAds } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إعدادات الإعلانات: DELETE /ads-settings-delete-all (مسح المحدد)
//  إعلانين تست بيتمسحوا مرة واحدة، وباقي الإعلانات بتفضل
// ============================================================
test.describe('API – Ads settings @api', () => {

    test('bulk delete selected ads', async ({ api }) => {
        const a = await createAd(api);
        const b = await createAd(api);
        const others = (await listAds(api)).filter((x) => x.id !== a.id && x.id !== b.id).map((x) => x.id);

        const res = await api.delete('/ads-settings-delete-all', { ids: [a.id, b.id] }, { label: 'DELETE selected ads' });
        expect(res.status()).toBe(200);

        const after = (await listAds(api)).map((x) => x.id);
        expect(after).not.toContain(a.id);
        expect(after).not.toContain(b.id);
        for (const id of others) expect(after, `Ad ${id} was deleted but not selected`).toContain(id);
    });
});
