import { test, expect, adFields, listAds } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إعدادات الإعلانات: POST /ads-settings (trigger_type_appear غلط)
//  trigger_type_appear لازم scroll / time ➜ غير كده 422
//  🐞 القيمة الغلط بتتقبل (200) والإعلان بيتحفظ بيها (Failed لحد ما يتصلح)
// ============================================================
test.describe('API – Ads settings @api @bug', () => {
    // بج معروف ➜ المفروض يقع، فمفيش retry (الإعادة بتضيّع وقت ولوجين على الأكونت)
    test.describe.configure({ retries: 0 });

    test('create ad with an invalid trigger_type_appear is rejected with 422', async ({ api }) => {
        test.info().annotations.push({ type: 'bug', description: 'POST /ads-settings accepts an invalid trigger_type_appear (200 instead of 422)' });

        const fields = adFields({ trigger_type_appear: 'not-a-valid-value' });
        const res = await api.post('/ads-settings', undefined, { label: 'POST create ad (invalid trigger_type_appear)', multipart: fields });
        if (res.ok()) (await listAds(api)).filter((a) => a.main_title === fields.main_title).forEach((a) => api.createdAdIds.add(a.id));

        expect(res.status(), 'Invalid trigger_type_appear was accepted').toBe(422);
    });
});
