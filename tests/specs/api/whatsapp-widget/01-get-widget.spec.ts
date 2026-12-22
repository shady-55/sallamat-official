import { test, expect, getWidget } from '../../../fixtures/api.fixture';

// ============================================================
//  API – ويدجت واتساب: GET /whatsapp-widget
//  ويدجت واحدة للتاجر وقيمها في الحدود المسموحة
// ============================================================
test.describe('API – WhatsApp widget @api', () => {

    test('get the merchant widget', async ({ api }) => {
        const w = await getWidget(api);
        expect(w.id).toBeGreaterThan(0);
        expect(typeof w.is_active).toBe('boolean');
        expect(['right', 'left']).toContain(w.icon_position);
        expect(String(w.whatsapp_phone)).toMatch(/^\d{11,15}$/);
        expect(w.background_color_header).toMatch(/^#[0-9A-Fa-f]{6}$/);
        expect(w.store_url, 'Widget has no store URL').toMatch(/^https?:\/\//);
    });
});
