import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات التلقائية: POST /automated-campaigns من غير بيانات ➜ 422
// ============================================================
test.describe('API – Automated campaigns @api', () => {

    test('create automated campaign with an empty body fails validation', async ({ api }) => {
        const res = await api.post('/automated-campaigns', {}, { label: 'POST auto campaign (empty)' });
        expect(res.status()).toBe(422);
        const body = await json(res);
        expect(body.key).toBe('validation');
        expect(body.msg).toContain('اسم الحملة');
    });
});
