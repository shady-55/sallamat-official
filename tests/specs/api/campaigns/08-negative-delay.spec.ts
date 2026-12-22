import { test, expect, json, approvedTestTemplateId, scheduledGroupCampaignBody, findCampaigns } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات اليدوية: POST /campaign – تأخير بالسالب
//  لازم 422 ومفيش حملة بتتعمل.
//  أمان: الحملة مستهدفة مجموعة تست فاضية ومجدولة بعد سنة ➜ حتى لو الـ validation فشلت مفيش رسالة هتتبعت
// ============================================================
test.describe('API – Campaigns @api', () => {

    test('negative delay is rejected', async ({ api, tempGroup }) => {
        const body = scheduledGroupCampaignBody(tempGroup.id, await approvedTestTemplateId(api), { delay: -5 });

        const res = await api.post('/campaign', body, { label: 'POST create campaign (invalid)' });
        const created = await findCampaigns(api, body.name, 'GET check no campaign was created');
        created.forEach((c) => api.createdCampaignIds.add(c.id));

        expect(res.status()).toBe(422);
        expect((await json(res)).msg).toContain('سالب');
        expect(created.length, 'Campaign was created despite the validation error').toBe(0);
    });
});
