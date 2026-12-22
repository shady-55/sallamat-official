import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – تسجيل الدخول: من غير إيميل وباسورد
//  لازم 422 "البريد الإلكتروني مطلوب." ومفيش token
// ============================================================
test.describe('API – Authentication @api', () => {

    test('login with empty fields is rejected (422)', async ({ api }) => {
        const res = await api.withoutToken().post('/auth/merchant/login', {}, { label: 'POST login (empty)' });
        expect(res.status()).toBe(422);
        const body = await json(res);
        expect(body.key).toBe('validation');
        expect(body.msg).toMatch(/البريد الإلكتروني\s+مطلوب/);
        expect(body.data?.token).toBeUndefined();
    });
});
