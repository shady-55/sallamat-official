import { test, expect, json, createInactiveAutoCampaign, findAutoCampaigns } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات التلقائية: PUT /automated-campaigns/{id}
//  تعديل الاسم والتأخير ➜ بيتحفظوا والحملة بتفضل مقفولة
// ============================================================
test.describe('API – Automated campaigns @api', () => {

    test('update an automated campaign', async ({ api }) => {
        const campaign = await createInactiveAutoCampaign(api);
        const name = `${campaign.name} edited`;
        const delay = { days: 0, hours: 2, minutes: 30, seconds: 0 };

        const res = await api.put(`/automated-campaigns/${campaign.id}`,
            { ...campaign.requestBody, name, first_reminder_delay: delay, is_active: false },
            { label: 'PUT auto campaign' });
        expect(res.status()).toBe(200);

        const data = (await json(await api.get(`/automated-campaigns/${campaign.id}`, { label: 'GET auto campaign after update' }))).data;
        expect(data.name).toBe(name);
        expect(data.is_active).toBe(false);
        // التفاصيل مفيهاش first_reminder_delay ➜ من الليست
        const listed = (await findAutoCampaigns(api, name, 'GET auto campaign in list')).find((c) => c.id === campaign.id);
        expect(listed?.first_reminder_delay).toEqual(delay);
    });
});
