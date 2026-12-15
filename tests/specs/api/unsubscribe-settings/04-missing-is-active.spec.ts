import { test, expect, json, getUnsubscribe, restoreUnsubscribe } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إلغاء الاشتراك: missing is_active
//  لازم 422 والإعدادات متتغيرش
// ============================================================
test.describe('API – Unsubscribe settings @api', () => {

    test('missing is_active is rejected (422)', async ({ api }) => {
        const before = await getUnsubscribe(api, 'GET settings (before)');
        const res = await api.post('/unsubscribe-settings', {}, { label: 'POST unsubscribe (missing is_active)' });
        // لو اتقبلت بالغلط ➜ نرجّع الإعدادات زي ما كانت
        if (res.ok()) await restoreUnsubscribe(api, before);
        expect(res.status()).toBe(422);
        expect((await json(res)).msg).toMatch(/حقل تفعيل نص إلغاء الاشتراك مطلوب/);

        const after = await getUnsubscribe(api, 'GET settings (after)');
        expect(after.is_active).toBe(before.is_active);
        expect(after.unsubscribe_text).toBe(before.unsubscribe_text);
    });
});
