import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات اليدوية: GET /campaign-report-details/{id}/export
//  تصدير تقرير حملة ➜ ملف Excel (xlsx) كـ attachment
// ============================================================
test.describe('API – Campaigns @api', () => {

    test('export the report of a sent campaign as Excel', async ({ api }) => {
        const list = await json(await api.get('/campaign', { params: { 'filter[status]': 'تم الارسال', paginate: 1 }, label: 'GET sent campaigns' }));
        const sent = list.data.data[0];
        test.skip(!sent, 'No sent campaign on the account');

        const res = await api.get(`/campaign-report-details/${sent.id}/export`, { label: 'GET export report' });
        expect(res.status()).toBe(200);
        expect(res.headers()['content-type']).toContain('spreadsheetml');
        expect(res.headers()['content-disposition']).toMatch(/attachment;.*\.xlsx/);
        // xlsx = ملف zip ➜ بيبدأ بـ PK
        expect((await res.body()).subarray(0, 2).toString()).toBe('PK');
    });
});
