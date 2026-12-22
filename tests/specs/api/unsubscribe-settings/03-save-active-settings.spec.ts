import { test, expect, json, getUnsubscribe, restoreUnsubscribe } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إلغاء الاشتراك: POST /unsubscribe-settings (حفظ مفعّل)
//  نص فيه الكلمة المفتاحية + رسالة تأكيد ➜ بيتحفظوا زي ما هما
//  وبعدين الإعدادات بترجع زي ما كانت (finally)
// ============================================================
test.describe('API – Unsubscribe settings @api', () => {

    test('save active unsubscribe settings then restore', async ({ api }) => {
        const original = await getUnsubscribe(api, 'GET settings (before)');
        const settings = {
            is_active: true,
            unsubscribe_text: `Auto API ${Date.now()}: send Stop to unsubscribe`,
            keywords_unsubscribe: 'Stop',
            confirmation_message: 'Auto API: you have been unsubscribed',
        };
        try {
            const res = await api.post('/unsubscribe-settings', settings, { label: 'POST save unsubscribe settings' });
            expect(res.status()).toBe(200);
            expect((await json(res)).data).toMatchObject(settings);
            expect(await getUnsubscribe(api, 'GET settings (after)')).toMatchObject(settings);
        } finally {
            await restoreUnsubscribe(api, original);
            const restored = await getUnsubscribe(api, 'GET settings (restored)');
            expect(restored.is_active).toBe(Boolean(original.is_active));
            expect(restored.unsubscribe_text).toBe(original.unsubscribe_text ?? null);
        }
    });
});
