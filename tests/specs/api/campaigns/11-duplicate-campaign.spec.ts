import { test, expect, json, createDraftCampaign, getCampaign } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات اليدوية: GET /campaign-duplicate/{id}
//  تكرار مسودة ➜ مسودة جديدة اسمها "<الاسم> (مكرر)" والأصل بيفضل زي ما هو
// ============================================================
test.describe('API – Campaigns @api', () => {

    test('duplicate a campaign creates a draft copy', async ({ api }) => {
        const draft = await createDraftCampaign(api);

        const res = await api.get(`/campaign-duplicate/${draft.id}`, { label: 'GET duplicate campaign' });
        const copy = (await json(res)).data;
        if (copy?.id) api.createdCampaignIds.add(copy.id); // تتمسح بعد التيست

        expect(res.status()).toBe(200);
        expect(copy.id).not.toBe(draft.id);
        expect(copy.name).toBe(`${draft.name} (مكرر)`);
        expect(copy.status).toBe('مسودة');
        expect((await getCampaign(api, draft.id, 'GET original campaign')).name, 'Original campaign changed').toBe(draft.name);
    });
});
