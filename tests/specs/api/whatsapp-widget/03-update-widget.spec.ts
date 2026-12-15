import { test, expect, json, getWidget, widgetPayload } from '../../../fixtures/api.fixture';

// ============================================================
//  API – ويدجت واتساب: POST /whatsapp-widget (تعديل)
//  بنغيّر نص الهيدر ورسالة الترحيب ومكان الأيقونة ➜ بيتحفظوا
//  وبعدين الويدجت بترجع بنفس قيمها الأصلية (finally)
// ============================================================
test.describe('API – WhatsApp widget @api', () => {

    test('update the widget then restore it', async ({ api }) => {
        const original = await getWidget(api, 'GET widget (before)');
        const changes = {
            text_header: `Auto API header ${Date.now()}`,
            welcome_message: 'Auto API welcome message',
            icon_position: original.icon_position === 'left' ? 'right' : 'left',
        };
        try {
            const res = await api.post('/whatsapp-widget', widgetPayload(original, changes), { label: 'POST update widget' });
            expect(res.status()).toBe(200);
            expect((await json(res)).data).toMatchObject(changes);
            expect(await getWidget(api, 'GET widget (after)')).toMatchObject(changes);
        } finally {
            const back = await api.post('/whatsapp-widget', widgetPayload(original), { label: 'POST restore widget' });
            expect(back.status(), 'Couldn\'t restore the widget').toBe(200);
            const restored = await getWidget(api, 'GET widget (restored)');
            expect(restored.text_header).toBe(original.text_header);
            expect(restored.icon_position).toBe(original.icon_position);
        }
    });
});
