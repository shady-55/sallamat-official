import { test, expect, json, listAds } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إعدادات الإعلانات: POST /ads-settings
//  إعلان جديد (مقفول) بيتعمل وبيظهر في الليست بنفس البيانات
// ============================================================
test.describe('API – Ads settings @api', () => {

    test('create an inactive ad', async ({ api, tempAd }) => {
        const found = (await listAds(api)).find((a) => a.id === tempAd.id);
        expect(found, 'New ad not in the list').toBeDefined();
        expect(found!.main_title).toBe(tempAd.main_title);
        expect(found!.is_active, 'Ad was created active').toBe(false);
        expect(found!.photo, 'Photo was not saved').toBeTruthy();
    });
});
