import { test, expect, json, getUnsubscribe, restoreUnsubscribe } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إلغاء الاشتراك: text without any keyword
//  لازم 422 والإعدادات متتغيرش
// ============================================================
test.describe('API – Unsubscribe settings @api', () => {

    test('text without any keyword is rejected (422)', async ({ api }) => {
        const before = await getUnsubscribe(api, 'GET settings (before)');
        const res = await api.post('/unsubscribe-settings', { is_active: true, unsubscribe_text: 'Auto API text with no keyword', keywords_unsubscribe: 'Stop', confirmation_message: 'Auto API' }, { label: 'POST unsubscribe (text without any keyword)' });
        // لو اتقبلت بالغلط ➜ نرجّع الإعدادات زي ما كانت
        if (res.ok()) await restoreUnsubscribe(api, before);
        expect(res.status()).toBe(422);
        expect((await json(res)).msg).toMatch(/كلمة مفتاحية واحدة على الأقل/);

        const after = await getUnsubscribe(api, 'GET settings (after)');
        expect(after.is_active).toBe(before.is_active);
        expect(after.unsubscribe_text).toBe(before.unsubscribe_text);
    });
});
