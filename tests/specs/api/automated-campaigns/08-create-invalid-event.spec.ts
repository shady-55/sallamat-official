import { test, expect, autoCampaignBody, findAutoCampaigns } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات التلقائية: POST /automated-campaigns بحدث مش موجود ➜ 422 ومفيش حملة بتتعمل
// ============================================================
test.describe('API – Automated campaigns @api', () => {

    test('create automated campaign with an unknown event fails', async ({ api }) => {
        const body = await autoCampaignBody(api, { event_name: 'not.an.event' });

        const res = await api.post('/automated-campaigns', body, { label: 'POST auto campaign (unknown event)' });
        const created = await findAutoCampaigns(api, body.name, 'GET check no auto campaign was created');
        created.forEach((c) => api.createdAutoCampaignIds.add(c.id));

        expect(res.status()).toBe(422);
        expect(created.length, 'Auto campaign was created with an unknown event').toBe(0);
    });
});
