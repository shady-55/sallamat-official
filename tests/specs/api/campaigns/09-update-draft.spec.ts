import { test, expect, createDraftCampaign, getCampaign } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات اليدوية: PUT /campaign/{id}
//  تعديل اسم المسودة ➜ الاسم الجديد بيظهر في التفاصيل والحملة بتفضل مسودة
// ============================================================
test.describe('API – Campaigns @api', () => {

    test('update a draft campaign name', async ({ api }) => {
        const draft = await createDraftCampaign(api);
        const newName = `${draft.name} edited`;

        const res = await api.put(`/campaign/${draft.id}`,
            { name: newName, duplicate_type: 'مرة واحدة', target_method: 'العملاء', save_as_draft: true },
            { label: 'PUT update draft' });
        expect(res.status()).toBe(200);

        const shown = await getCampaign(api, draft.id, 'GET campaign after update');
        expect(shown.name).toBe(newName);
        expect(shown.status).toBe('مسودة');
    });
});
