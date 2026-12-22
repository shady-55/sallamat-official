import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الإحصائيات: POST /statistics/read-report-campaign + GET /statistics/get-status-report-campaign
//  بعد "تم القراءة" حالة التقرير بتبقى read = true
//  ملحوظة: الـ body لازم فيه read (الـ swagger مش ذاكره – من غيره 422 "The read field is required.")
// ============================================================
test.describe('API – Statistics @api', () => {

    test('mark campaign report as read', async ({ api }) => {
        const res = await api.post('/statistics/read-report-campaign', { read: true }, { label: 'POST read report' });
        expect(res.status()).toBe(200);

        const status = await api.get('/statistics/get-status-report-campaign', { label: 'GET report status' });
        expect(status.status()).toBe(200);
        expect((await json(status)).data.read).toBe(true);
    });
});
