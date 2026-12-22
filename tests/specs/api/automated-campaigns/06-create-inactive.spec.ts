import { test, expect, json, createInactiveAutoCampaign, findAutoCampaigns } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات التلقائية: POST /automated-campaigns (is_active: false)
//  الحملة بتتعمل مقفولة (status inactive) بالقالب والتأخير المطلوبين.
//  أمان: مقفولة ومفيش تيست بيفعّلها ➜ مفيش رسايل على أحداث المتجر. بتتمسح بعد التيست.
// ============================================================
test.describe('API – Automated campaigns @api', () => {

    test('create an inactive automated campaign', async ({ api }) => {
        const campaign = await createInactiveAutoCampaign(api);

        const res = await api.get(`/automated-campaigns/${campaign.id}`, { label: 'GET auto campaign' });
        expect(res.status()).toBe(200);
        const data = (await json(res)).data;
        expect(data.name).toBe(campaign.name);
        expect(data.is_active).toBe(false);
        expect(data.status).toBe('inactive');
        expect(data.msg_template_id).toBe(campaign.requestBody.msg_template_id);
        // التفاصيل (GET /{id}) مفيهاش first_reminder_delay ➜ بنتأكد منه من الليست
        const listed = (await findAutoCampaigns(api, campaign.name, 'GET auto campaign in list')).find((c) => c.id === campaign.id);
        expect(listed?.first_reminder_delay).toEqual(campaign.requestBody.first_reminder_delay);
    });
});
