import { test, expect, createInactiveAutoCampaign } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات التلقائية: DELETE /automated-campaigns/{id} ➜ 200 وبعدها 404
// ============================================================
test.describe('API – Automated campaigns @api', () => {

    test('delete an automated campaign', async ({ api }) => {
        const campaign = await createInactiveAutoCampaign(api);

        const res = await api.delete(`/automated-campaigns/${campaign.id}`, undefined, { label: 'DELETE auto campaign' });
        expect(res.status()).toBe(200);
        expect((await api.get(`/automated-campaigns/${campaign.id}`, { label: 'GET deleted auto campaign' })).status()).toBe(404);
    });
});
