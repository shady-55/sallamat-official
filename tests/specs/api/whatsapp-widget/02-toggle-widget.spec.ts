import { test, expect, json, getWidget } from '../../../fixtures/api.fixture';

// ============================================================
//  API – ويدجت واتساب: PUT /whatsapp-widget/toggle
//  التوجل بيعكس الحالة، والتاني بيرجّعها زي ما كانت
// ============================================================
test.describe('API – WhatsApp widget @api', () => {

    test('toggle the widget and back', async ({ api }) => {
        const original: boolean = (await getWidget(api, 'GET widget (before)')).is_active;
        const toggle = () => api.put('/whatsapp-widget/toggle', undefined, { label: 'PUT toggle widget' });

        const first = await toggle();
        try {
            expect(first.status()).toBe(200);
            expect((await json(first)).data).toBe(!original);
            expect((await getWidget(api, 'GET widget (toggled)')).is_active).toBe(!original);
        } finally {
            if (first.ok()) {
                const back = await toggle();
                expect(back.status(), 'Couldn\'t toggle the widget back').toBe(200);
                expect((await getWidget(api, 'GET widget (restored)')).is_active).toBe(original);
            }
        }
    });
});
