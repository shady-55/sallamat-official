import { test, expect, json, adFields } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إعدادات الإعلانات: POST /ads-settings/{id} (تعديل)
//  تعديل العناوين والألوان من غير صورة جديدة (photo اختيارية في التعديل) ➜ القيم الجديدة بتتحفظ
// ============================================================
test.describe('API – Ads settings @api', () => {

    test('update ad titles and colors', async ({ api, tempAd }) => {
        const main_title = tempAd.main_title.replace('API', 'API Updated');
        const res = await api.post(`/ads-settings/${tempAd.id}`, undefined, {
            label: 'POST update ad',
            multipart: adFields({ photo: undefined, main_title, sub_title: 'Updated sub title', bg_color: '#000000', device_type: 'mobile' }),
        });
        expect(res.status()).toBe(200);

        const ad = (await json(await api.get(`/ads-settings/${tempAd.id}`, { label: 'GET ad' }))).data;
        expect(ad.main_title).toBe(main_title);
        expect(ad.sub_title).toBe('Updated sub title');
        expect(String(ad.bg_color).toLowerCase()).toBe('#000000');
        expect(ad.device_type).toBe('mobile');
        expect(ad.photo, 'Photo was removed by an update without a photo').toBeTruthy();
    });
});
