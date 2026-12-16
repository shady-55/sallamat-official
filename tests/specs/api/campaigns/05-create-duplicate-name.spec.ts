import { test, expect, json, createDraftCampaign, findCampaigns } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات اليدوية: POST /campaign باسم موجود
//  اسم الحملة لازم يكون فريد للتاجر ➜ 422 ومفيش نسخة تانية بتتعمل
// ============================================================
test.describe('API – Campaigns @api', () => {

    test('create campaign with an existing name fails', async ({ api }) => {
        const draft = await createDraftCampaign(api);

        const res = await api.post('/campaign',
            { name: draft.name, duplicate_type: 'مرة واحدة', target_method: 'العملاء', save_as_draft: true },
            { label: 'POST create campaign (same name)' });
        const sameName = (await findCampaigns(api, draft.name)).filter((c) => c.name === draft.name);
        sameName.forEach((c) => api.createdCampaignIds.add(c.id));

        expect(res.status()).toBe(422);
        expect((await json(res)).msg).toContain('مستخدم');
        expect(sameName.length, 'A second campaign with the same name was created').toBe(1);
    });
});
