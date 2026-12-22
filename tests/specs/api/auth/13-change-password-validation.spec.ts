import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – تغيير الباسورد: POST /auth/merchant/change-password (validation بس)
//  ⚠️ تغيير الباسورد بجد بيقفل الـ session ➜ بنبعت باسورد قديم غلط دايمًا (مفيش حاجة بتتغير)
//  حقول ناقصة / باسورد قديم غلط ➜ 422 والـ token لسه شغال
// ============================================================
test.describe('API – Authentication @api', () => {

    const cases: Array<[string, Record<string, unknown>, RegExp]> = [
        ['missing fields', {}, /كلمة المرور القديمة مطلوبة/],
        ['wrong old password', { old_password: 'WrongOld123!', password: 'NewPass123!', password_confirmation: 'NewPass123!' }, /كلمة المرور القديمة غير صحيحة/],
    ];

    for (const [name, data, msg] of cases) {
        test(`change password rejects ${name} (422)`, async ({ api }) => {
            const res = await api.post('/auth/merchant/change-password', data, { label: `POST change password (${name})` });
            expect(res.status()).toBe(422);
            expect((await json(res)).msg).toMatch(msg);
            expect((await api.get('/auth/merchant/show', { label: 'GET show (still logged in)' })).status()).toBe(200);
        });
    }
});
