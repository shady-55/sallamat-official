import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إعدادات الإعلانات: PUT /ads-settings/{id}/disable-or-enable
//  التوجل بيشغّل الإعلان المقفول وبعدين يقفله تاني
// ============================================================
test.describe('API – Ads settings @api', () => {

    test('enable then disable an ad', async ({ api, tempAd }) => {
        const active = async () => (await json(await api.get(`/ads-settings/${tempAd.id}`, { label: 'GET ad' }))).data.is_active;
        const toggle = async () => api.put(`/ads-settings/${tempAd.id}/disable-or-enable`, undefined, { label: 'PUT enable/disable ad' });

        const on = await toggle();
        test.skip(on.status() === 400, 'Already 4 active ads on the account');
        expect(on.status()).toBe(200);
        expect(Boolean(await active()), 'Ad was not enabled').toBe(true);

        expect((await toggle()).status()).toBe(200);
        expect(Boolean(await active()), 'Ad was not disabled').toBe(false);
    });
});
