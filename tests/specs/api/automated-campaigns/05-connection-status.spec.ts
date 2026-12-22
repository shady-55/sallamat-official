import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات التلقائية: GET /automated-campaigns/connection-status
//  حالة ربط واتساب: is_active (boolean) + الرقم لو مربوط
// ============================================================
test.describe('API – Automated campaigns @api', () => {

    test('connection status returns the WhatsApp link state', async ({ api }) => {
        const res = await api.get('/automated-campaigns/connection-status', { label: 'GET connection status' });
        expect(res.status()).toBe(200);
        const data = (await json(res)).data;

        expect(typeof data.is_active).toBe('boolean');
        if (data.is_active) expect(data.whatsapp_number, 'Connected but no WhatsApp number').toBeTruthy();
    });
});
