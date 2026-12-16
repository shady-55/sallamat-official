import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات اليدوية: POST /campaign من غير بيانات
//  لازم 422 validation (اسم الحملة مطلوب) ومفيش حملة بتتعمل
// ============================================================
test.describe('API – Campaigns @api', () => {

    test('create campaign with an empty body fails validation', async ({ api }) => {
        const res = await api.post('/campaign', {}, { label: 'POST create campaign (empty)' });
        expect(res.status()).toBe(422);
        const body = await json(res);
        expect(body.key).toBe('validation');
        expect(body.msg).toContain('اسم الحملة');
    });
});
