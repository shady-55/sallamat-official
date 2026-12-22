import { test, expect, json } from '../../../fixtures/api.fixture';
import testData from '../../../testdata/testdata.json';

// ============================================================
//  API – التاجر الحالي: GET /auth/merchant/show
//  بيرجّع بيانات صاحب الـ token (الإيميل بتاع الأكونت) + الباقة
// ============================================================
test.describe('API – Authentication @api', () => {

    test('show returns the logged-in merchant', { tag: '@smoke' }, async ({ api }) => {
        const res = await api.get('/auth/merchant/show');
        expect(res.status()).toBe(200);
        const m = (await json(res)).data;
        expect(m.email).toBe(testData.validUser.email);
        expect(m.id).toBeGreaterThan(0);
        expect(typeof m.protection_status).toBe('boolean');
        expect(typeof m.blacklist_active).toBe('boolean');
        expect(m.plan?.id, 'No plan on the merchant').toBeGreaterThan(0);
        expect(m.plan.user?.id).toBe(m.id);
    });
});
