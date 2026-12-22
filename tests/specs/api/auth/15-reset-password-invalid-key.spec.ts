import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إعادة تعيين الباسورد: POST /auth/merchant/reset-password
//  key غلط ➜ 400 "فشل إعادة تعيين كلمة المرور" والباسورد مبيتغيرش
//  ⚠️ endpoints الباسورد عليها throttle (~3 في الدقيقة) ➜ 429 لو اتشغلت كتير ورا بعض
// ============================================================
test.describe('API – Authentication @api', () => {

    test('reset password with a wrong key fails', async ({ api }) => {
        const res = await api.withoutToken().post('/auth/merchant/reset-password',
            { key: `WRONGKEY${Date.now()}`, password: 'AutoReset12345!' }, { label: 'POST reset password (wrong key)' });
        expect(res.status()).toBe(400);
        expect((await json(res)).msg).toMatch(/فشل إعادة تعيين كلمة المرور/);
    });
});
