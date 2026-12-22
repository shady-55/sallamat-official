import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – نسيت الباسورد: POST /auth/merchant/forget-password (validation بس)
//  إيميل مش بصيغة صح ➜ 422 (مبنبعتش إيميل حقيقي عشان ميوصلش رابط reset للأكونت)
//  ⚠️ endpoints الباسورد عليها throttle (~3 في الدقيقة) ➜ 429 لو اتشغلت كتير ورا بعض
// ============================================================
test.describe('API – Authentication @api', () => {

    test('forget password rejects an invalid email (422)', async ({ api }) => {
        const res = await api.withoutToken().post('/auth/merchant/forget-password', { email: 'not-an-email' }, { label: 'POST forget password (bad email)' });
        expect(res.status()).toBe(422);
        expect((await json(res)).msg).toMatch(/بريد إلكتروني صالح/);
    });
});
