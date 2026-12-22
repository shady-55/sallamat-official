import { test, expect, createDraftCampaign } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات اليدوية: DELETE /campaign/{id}
//  مسح مسودة ➜ 200 وبعدها GET بيرجّع 404
// ============================================================
test.describe('API – Campaigns @api', () => {

    test('delete a draft campaign', async ({ api }) => {
        const draft = await createDraftCampaign(api);

        const res = await api.delete(`/campaign/${draft.id}`, undefined, { label: 'DELETE campaign' });
        expect(res.status()).toBe(200);

        const after = await api.get(`/campaign/${draft.id}`, { label: 'GET deleted campaign' });
        expect(after.status()).toBe(404);
    });
});
