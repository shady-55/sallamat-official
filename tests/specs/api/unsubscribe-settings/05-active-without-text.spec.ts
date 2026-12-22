import { test, expect, json, getUnsubscribe, restoreUnsubscribe } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إلغاء الاشتراك: active without text
//  لازم 422 والإعدادات متتغيرش
// ============================================================
test.describe('API – Unsubscribe settings @api', () => {

    test('active without text is rejected (422)', async ({ api }) => {
        const before = await getUnsubscribe(api, 'GET settings (before)');
        const res = await api.post('/unsubscribe-settings', { is_active: true }, { label: 'POST unsubscribe (active without text)' });
        // لو اتقبلت بالغلط ➜ نرجّع الإعدادات زي ما كانت
        if (res.ok()) await restoreUnsubscribe(api, before);
        expect(res.status()).toBe(422);
        expect((await json(res)).msg).toMatch(/برجاء إدخال نص إلغاء الاشتراك/);

        const after = await getUnsubscribe(api, 'GET settings (after)');
        expect(after.is_active).toBe(before.is_active);
        expect(after.unsubscribe_text).toBe(before.unsubscribe_text);
    });
});
