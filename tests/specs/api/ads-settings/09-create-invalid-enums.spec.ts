import { test, expect, json, adFields, listAds } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إعدادات الإعلانات: POST /ads-settings (قيم enum غلط)
//  device_type / audience_type / page_selection برا القيم المسموحة ➜ 422  (trigger_type_appear في 19 – bug)
// ============================================================
test.describe('API – Ads settings @api', () => {

    for (const field of ['device_type', 'audience_type', 'page_selection']) {
        test(`create ad with an invalid ${field} is rejected with 422`, async ({ api }) => {
            const fields = adFields({ [field]: 'not-a-valid-value' });
            const res = await api.post('/ads-settings', undefined, { label: `POST create ad (invalid ${field})`, multipart: fields });
            if (res.ok()) (await listAds(api)).filter((a) => a.main_title === fields.main_title).forEach((a) => api.createdAdIds.add(a.id));

            expect(res.status(), `Invalid ${field} was accepted`).toBe(422);
        });
    }
});
