import { test, expect, json, getWidget, widgetPayload } from '../../../fixtures/api.fixture';

// ============================================================
//  API – ويدجت واتساب: invalid icon position
//  لازم 422 والويدجت متتغيرش
// ============================================================
test.describe('API – WhatsApp widget @api', () => {

    test('invalid icon position is rejected (422)', async ({ api }) => {
        const before = await getWidget(api, 'GET widget (before)');
        const res = await api.post('/whatsapp-widget', widgetPayload(before, { icon_position: 'top' }), { label: 'POST widget (invalid icon position)' });
        // لو اتقبلت بالغلط ➜ نرجّع الويدجت زي ما كانت
        if (res.ok()) await api.post('/whatsapp-widget', widgetPayload(before), { label: 'POST restore widget' });
        expect(res.status()).toBe(422);
        expect((await json(res)).msg).toMatch(/موضع الأيقونة المحدد غير صالح/);

        const after = await getWidget(api, 'GET widget (after)');
        expect(after.whatsapp_phone).toBe(before.whatsapp_phone);
        expect(after.icon_position).toBe(before.icon_position);
    });
});
