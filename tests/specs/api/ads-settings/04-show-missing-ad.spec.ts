import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إعدادات الإعلانات: GET /ads-settings/{id} (إعلان مش موجود)
//  id مش موجود ➜ 404 (مش 500)
// ============================================================
test.describe('API – Ads settings @api', () => {

    test('show an ad that does not exist returns 404', async ({ api }) => {
        const res = await api.get('/ads-settings/999999999', { label: 'GET missing ad' });
        expect(res.status()).toBe(404);
    });
});
