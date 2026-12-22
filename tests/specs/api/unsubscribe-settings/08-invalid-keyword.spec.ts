import { test, expect, json, getUnsubscribe, restoreUnsubscribe } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إلغاء الاشتراك: keyword outside the allowed list
//  لازم 422 والإعدادات متتغيرش
// ============================================================
test.describe('API – Unsubscribe settings @api', () => {

    test('keyword outside the allowed list is rejected (422)', async ({ api }) => {
        const before = await getUnsubscribe(api, 'GET settings (before)');
        const res = await api.post('/unsubscribe-settings', { is_active: true, unsubscribe_text: 'Auto API: send Stop or Cancel', keywords_unsubscribe: 'Cancel', confirmation_message: 'Auto API' }, { label: 'POST unsubscribe (keyword outside the allowed list)' });
        // لو اتقبلت بالغلط ➜ نرجّع الإعدادات زي ما كانت
        if (res.ok()) await restoreUnsubscribe(api, before);
        expect(res.status()).toBe(422);
        expect((await json(res)).msg).toMatch(/الكلمة المفتاحية المحددة غير صالحة/);

        const after = await getUnsubscribe(api, 'GET settings (after)');
        expect(after.is_active).toBe(before.is_active);
        expect(after.unsubscribe_text).toBe(before.unsubscribe_text);
    });
});
