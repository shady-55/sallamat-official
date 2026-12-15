import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الإحصائيات: GET /statistics/report-campaign
//  تقرير نظام الحماية: الحملات المؤجلة والضايعة، والعدد = طول الليست
// ============================================================
test.describe('API – Statistics @api', () => {

    test('campaign failure report counts match the lists', async ({ api }) => {
        const res = await api.get('/statistics/report-campaign');
        expect(res.status()).toBe(200);
        const r = (await json(res)).data;

        const postponed = r.postponed_campaigns;
        expect(Array.isArray(postponed.postponed_campaigns)).toBe(true);
        expect(postponed.manual_postponed_campaign_count).toBe(postponed.postponed_campaigns.length);

        const lost = r.lost_campaigns;
        expect(Array.isArray(lost.lost_campaigns)).toBe(true);
        expect(lost.lost_auto_campaign_count).toBe(lost.lost_campaigns.length);
        expect(lost.count_customer_in_lost).toBeGreaterThanOrEqual(0);
    });
});
