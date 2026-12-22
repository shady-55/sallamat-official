import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – العملاء: POST /customers/block برقم قصير ➜ 422 (الرقم لازم 9–15 رقم)
// ============================================================
test.describe('API – Customers @api', () => {

    test('block with an invalid mobile fails validation', async ({ api }) => {
        const res = await api.post('/customers/block', { mobile: '12', mobile_code: '966' }, { label: 'POST block (invalid mobile)' });
        expect(res.status()).toBe(422);
        const body = await json(res);
        expect(body.key).toBe('validation');
        expect(body.msg).toContain('9');
    });
});
