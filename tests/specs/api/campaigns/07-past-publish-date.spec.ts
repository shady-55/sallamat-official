import { test, expect, json, approvedTestTemplateId, scheduledGroupCampaignBody, findCampaigns } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات اليدوية: POST /campaign – تاريخ نشر في الماضي
//  لازم 422 ومفيش حملة بتتعمل.
//  أمان: الحملة مستهدفة مجموعة تست فاضية ومجدولة بعد سنة ➜ حتى لو الـ validation فشلت مفيش رسالة هتتبعت
// ============================================================
test.describe('API – Campaigns @api', () => {

    test('publish date in the past is rejected', async ({ api, tempGroup }) => {
        const body = scheduledGroupCampaignBody(tempGroup.id, await approvedTestTemplateId(api), { publish_date: '2020-01-01 10:00:00' });

        const res = await api.post('/campaign', body, { label: 'POST create campaign (invalid)' });
        const created = await findCampaigns(api, body.name, 'GET check no campaign was created');
        created.forEach((c) => api.createdCampaignIds.add(c.id));

        expect(res.status()).toBe(422);
        expect((await json(res)).msg).toContain('الماضي');
        expect(created.length, 'Campaign was created despite the validation error').toBe(0);
    });
});
