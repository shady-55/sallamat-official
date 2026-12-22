import { test, expect, json, getUnsubscribe, restoreUnsubscribe } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إلغاء الاشتراك: PUT /unsubscribe-settings/toggle
//  التوجل بيعكس الحالة، والتاني بيرجّعها، والنص مبيتغيرش
// ============================================================
test.describe('API – Unsubscribe settings @api', () => {

    test('toggle unsubscribe text and back', async ({ api }) => {
        const original = await getUnsubscribe(api, 'GET settings (before)');
        test.skip(!original.id, 'Unsubscribe settings not configured on this account');
        const toggle = () => api.put('/unsubscribe-settings/toggle', undefined, { label: 'PUT toggle unsubscribe' });

        try {
            const on = await toggle();
            expect(on.status()).toBe(200);
            expect((await json(on)).data).toBe(!original.is_active);
            const toggled = await getUnsubscribe(api, 'GET settings (toggled)');
            expect(toggled.is_active).toBe(!original.is_active);
            expect(toggled.unsubscribe_text).toBe(original.unsubscribe_text);

            const off = await toggle();
            expect(off.status()).toBe(200);
            expect((await getUnsubscribe(api, 'GET settings (toggled back)')).is_active).toBe(original.is_active);
        } finally {
            if ((await getUnsubscribe(api, 'GET settings (check)')).is_active !== original.is_active) await restoreUnsubscribe(api, original);
        }
    });
});
