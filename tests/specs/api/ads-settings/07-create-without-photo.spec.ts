import { test, expect, json, adFields, listAds } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إعدادات الإعلانات: POST /ads-settings (من غير صورة)
//  photo مطلوبة في الإنشاء ➜ 422 ومفيش إعلان بيتعمل
// ============================================================
test.describe('API – Ads settings @api', () => {

    test('create ad without a photo is rejected with 422', async ({ api }) => {
        const fields = adFields({ photo: undefined });
        const res = await api.post('/ads-settings', undefined, { label: 'POST create ad (no photo)', multipart: fields });
        if (res.ok()) (await listAds(api)).filter((a) => a.main_title === fields.main_title).forEach((a) => api.createdAdIds.add(a.id));

        expect(res.status()).toBe(422);
    });
});
