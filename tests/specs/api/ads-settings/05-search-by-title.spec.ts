import { test, expect, json, listAds } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إعدادات الإعلانات: GET /ads-settings?search=…
//  البحث بالعنوان الرئيسي (فيه مسافات) بيرجّع الإعلان ده بس
// ============================================================
test.describe('API – Ads settings @api', () => {

    test('search ads by main title', async ({ api, tempAd }) => {
        const rows = await listAds(api, tempAd.main_title);
        expect(rows.map((a) => a.id), `"${tempAd.main_title}" not found by search`).toContain(tempAd.id);
        for (const a of rows) expect(a.main_title).toContain(tempAd.main_title);
    });
});
