import { test, expect, json, adFields, listAds } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إعدادات الإعلانات: POST /ads-settings (من غير عنوان رئيسي)
//  main_title مطلوب ➜ 422
// ============================================================
test.describe('API – Ads settings @api', () => {

    test('create ad without a main title is rejected with 422', async ({ api }) => {
        const fields = adFields({ main_title: undefined, first_title: `Auto Ad API no-title ${Date.now()}` });
        const res = await api.post('/ads-settings', undefined, { label: 'POST create ad (no main_title)', multipart: fields });
        if (res.ok()) (await listAds(api)).filter((a) => a.first_title === fields.first_title).forEach((a) => api.createdAdIds.add(a.id));

        expect(res.status()).toBe(422);
    });
});
