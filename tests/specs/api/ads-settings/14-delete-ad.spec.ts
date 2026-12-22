import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إعدادات الإعلانات: DELETE /ads-settings/{id}
//  الإعلان بيتمسح وGET بعدها 404
// ============================================================
test.describe('API – Ads settings @api', () => {

    test('delete ad', async ({ api, tempAd }) => {
        const res = await api.delete(`/ads-settings/${tempAd.id}`, undefined, { label: 'DELETE ad' });
        expect(res.status()).toBe(200);

        const show = await api.get(`/ads-settings/${tempAd.id}`, { label: 'GET deleted ad' });
        expect(show.status(), 'Deleted ad is still returned').toBe(404);
    });
});
