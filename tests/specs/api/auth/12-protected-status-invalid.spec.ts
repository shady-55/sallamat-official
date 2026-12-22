import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحماية: status ناقص أو مش boolean
//  لازم 422
// ============================================================
test.describe('API – Authentication @api', () => {

    const cases: Array<[string, Record<string, unknown>, RegExp]> = [
        ['missing status', {}, /يرجى تحديد حالة حماية التاجر/],
        ['non-boolean status', { status: 'abc' }, /غير صحيحة/],
    ];

    for (const [name, data, msg] of cases) {
        test(`protection status rejects ${name} (422)`, async ({ api }) => {
            const res = await api.post('/auth/merchant/protected-status', data, { label: `POST protection (${name})` });
            expect(res.status()).toBe(422);
            expect((await json(res)).msg).toMatch(msg);
        });
    }
});
