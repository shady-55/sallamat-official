import { test, expect, json, getUnsubscribe, restoreUnsubscribe } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إلغاء الاشتراك: active without confirmation message
//  لازم 422 والإعدادات متتغيرش
// ============================================================
test.describe('API – Unsubscribe settings @api', () => {

    test('active without confirmation message is rejected (422)', async ({ api }) => {
        const before = await getUnsubscribe(api, 'GET settings (before)');
        const res = await api.post('/unsubscribe-settings', { is_active: true, unsubscribe_text: 'Auto API: send Stop now', keywords_unsubscribe: 'Stop' }, { label: 'POST unsubscribe (active without confirmation message)' });
        // لو اتقبلت بالغلط ➜ نرجّع الإعدادات زي ما كانت
        if (res.ok()) await restoreUnsubscribe(api, before);
        expect(res.status()).toBe(422);
        expect((await json(res)).msg).toMatch(/رسالة التأكيد/);

        const after = await getUnsubscribe(api, 'GET settings (after)');
        expect(after.is_active).toBe(before.is_active);
        expect(after.unsubscribe_text).toBe(before.unsubscribe_text);
    });
});
