import { test, expect, json, createDraftCampaign, getCampaign } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات اليدوية: PUT /campaign/run-or-pause/{id} بحالة غلط
//  status لازم run أو pause ➜ 422 والمسودة بتفضل مسودة.
//  (مفيش تيست بيبعت run بجد – ده هيبعت رسايل)
// ============================================================
test.describe('API – Campaigns @api', () => {

    test('run-or-pause with an invalid status is rejected', async ({ api }) => {
        const draft = await createDraftCampaign(api);

        const res = await api.put(`/campaign/run-or-pause/${draft.id}`, { status: 'not-a-status' }, { label: 'PUT run-or-pause (invalid)' });
        expect(res.status()).toBe(422);
        expect((await json(res)).key).toBe('validation');
        expect((await getCampaign(api, draft.id, 'GET campaign after')).status).toBe('مسودة');
    });
});
