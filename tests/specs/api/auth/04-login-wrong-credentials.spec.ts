import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – تسجيل الدخول: إيميل مش موجود / باسورد غلط
//  لازم 422 "بيانات غير صالحة" ومفيش token
//  (إيميل وهمي عشان منقفلش الأكونت الحقيقي بمحاولات غلط)
// ============================================================
test.describe('API – Authentication @api', () => {

    test('login with wrong credentials is rejected', async ({ api }) => {
        const res = await api.withoutToken().post('/auth/merchant/login',
            { email: `nobody.auto.api.${Date.now()}@example.com`, password: 'Wrong12345!' }, { label: 'POST login (wrong)' });
        expect(res.status()).toBe(422);
        const body = await json(res);
        expect(body.msg).toMatch(/بيانات غير صالحة/);
        expect(body.data?.token).toBeUndefined();
    });
});
