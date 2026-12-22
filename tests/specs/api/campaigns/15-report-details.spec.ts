import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات اليدوية: GET /campaign-report-details/{id}
//  تقرير حملة اتبعتت: تفاصيل الحملة + القالب + الإحصائيات (النسب بين 0 و 100) + العملاء
// ============================================================
test.describe('API – Campaigns @api', () => {

    test('report details of a sent campaign', async ({ api }) => {
        const list = await json(await api.get('/campaign', { params: { 'filter[status]': 'تم الارسال', paginate: 1 }, label: 'GET sent campaigns' }));
        const sent = list.data.data[0];
        test.skip(!sent, 'No sent campaign on the account');

        const res = await api.get(`/campaign-report-details/${sent.id}`, { label: 'GET report details' });
        expect(res.status()).toBe(200);
        const { campaign_details, template_details, statistics, customers } = (await json(res)).data;

        expect(campaign_details.id).toBe(sent.id);
        expect(campaign_details.name).toBe(sent.name);
        expect(template_details?.id, 'Report has no template').toBeTruthy();
        for (const rate of ['sending_rate', 'delivering_rate', 'reading_rate', 'failure_rate']) {
            expect(statistics[rate], rate).toBeGreaterThanOrEqual(0);
            expect(statistics[rate], rate).toBeLessThanOrEqual(100);
        }
        expect(Array.isArray(customers)).toBe(true);
        expect(customers.length).toBeLessThanOrEqual(statistics.recipients_count);
    });
});
