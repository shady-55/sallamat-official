import { test, expect, json, listAds } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إعدادات الإعلانات: GET /ads-settings
//  الليست بترجع كل إعلانات التاجر وكل إعلان فيه id و main_title و is_active
// ============================================================
test.describe('API – Ads settings @api', () => {

    test('list ads returns all merchant ads', async ({ api }) => {
        const ads = await listAds(api);
        expect(Array.isArray(ads)).toBe(true);
        for (const ad of ads) {
            expect(typeof ad.id).toBe('number');
            expect(ad.main_title, `Ad ${ad.id} has no main_title`).toBeTruthy();
            expect(typeof ad.is_active, `Ad ${ad.id} is_active`).toBe('boolean');
        }
    });
});
