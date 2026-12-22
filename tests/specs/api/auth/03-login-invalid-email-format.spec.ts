import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – تسجيل الدخول: إيميل مش بصيغة صح
//  لازم 422 (البريد لازم يكون عنوان صالح)
// ============================================================
test.describe('API – Authentication @api', () => {

    test('login with an invalid email format is rejected (422)', async ({ api }) => {
        const res = await api.withoutToken().post('/auth/merchant/login',
            { email: 'not-an-email', password: 'Whatever123!' }, { label: 'POST login (bad email)' });
        expect(res.status()).toBe(422);
        const body = await json(res);
        expect(body.key).toBe('validation');
        expect(body.msg).toMatch(/بريد إلكتروني صالح/);
    });
});
