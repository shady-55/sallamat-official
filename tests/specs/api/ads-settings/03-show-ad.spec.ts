import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إعدادات الإعلانات: GET /ads-settings/{id}
//  تفاصيل الإعلان فيها كل الإعدادات اللي اتبعتت وقت الإنشاء
// ============================================================
test.describe('API – Ads settings @api', () => {

    test('show ad returns the saved settings', async ({ api, tempAd }) => {
        const res = await api.get(`/ads-settings/${tempAd.id}`, { label: 'GET ad' });
        expect(res.status()).toBe(200);
        const ad = (await json(res)).data;

        expect(ad.id).toBe(tempAd.id);
        expect(ad.main_title).toBe(tempAd.main_title);
        expect(ad.sub_title).toBe('Automated sub title');
        expect(ad.first_title).toBe('Automated first title');
        expect(ad.device_type).toBe('both');
        expect(ad.audience_type).toBe('both');
        expect(ad.trigger_type_appear).toBe('scroll');
        expect(ad.page_selection).toBe('all');
        expect(String(ad.bg_color).toLowerCase()).toBe('#ffffff');
    });
});
