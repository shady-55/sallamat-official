import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الإحصائيات: POST /statistics/read-report-campaign (من غير read)
//  الحقل read مطلوب ➜ 422 "The read field is required."
// ============================================================
test.describe('API – Statistics @api', () => {

    test('mark report as read without the read field is rejected with 422', async ({ api }) => {
        const res = await api.post('/statistics/read-report-campaign', {}, { label: 'POST read report (no read)' });
        expect(res.status()).toBe(422);
        expect((await json(res)).msg).toContain('read');
    });
});
