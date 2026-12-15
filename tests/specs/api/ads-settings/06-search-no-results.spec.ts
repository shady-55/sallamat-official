import { test, expect, json, listAds } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إعدادات الإعلانات: GET /ads-settings?search=… (مفيش نتايج)
//  نص مش موجود ➜ 200 وليست فاضية
// ============================================================
test.describe('API – Ads settings @api', () => {

    test('search with no match returns an empty list', async ({ api }) => {
        expect(await listAds(api, `no-such-ad-${Date.now()}`)).toEqual([]);
    });
});
