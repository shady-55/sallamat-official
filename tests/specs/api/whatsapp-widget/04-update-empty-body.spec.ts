import { test, expect, json, getWidget, widgetPayload } from '../../../fixtures/api.fixture';

// ============================================================
//  API – ويدجت واتساب: empty body
//  لازم 422 والويدجت متتغيرش
// ============================================================
test.describe('API – WhatsApp widget @api', () => {

    test('empty body is rejected (422)', async ({ api }) => {
        const before = await getWidget(api, 'GET widget (before)');
        const res = await api.post('/whatsapp-widget', {}, { label: 'POST widget (empty body)' });
        // لو اتقبلت بالغلط ➜ نرجّع الويدجت زي ما كانت
        if (res.ok()) await api.post('/whatsapp-widget', widgetPayload(before), { label: 'POST restore widget' });
        expect(res.status()).toBe(422);
        expect((await json(res)).msg).toMatch(/حقل تفعيل الحالة مطلوب/);

        const after = await getWidget(api, 'GET widget (after)');
        expect(after.whatsapp_phone).toBe(before.whatsapp_phone);
        expect(after.icon_position).toBe(before.icon_position);
    });
});
