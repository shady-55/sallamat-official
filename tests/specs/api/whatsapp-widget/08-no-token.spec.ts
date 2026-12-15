import { test, expect } from '../../../fixtures/api.fixture';

// ============================================================
//  API – ويدجت واتساب: من غير token ➜ 401
// ============================================================
test.describe('API – WhatsApp widget @api', () => {

    const endpoints: Array<['GET' | 'POST' | 'PUT', string]> = [
        ['GET', '/whatsapp-widget'], ['POST', '/whatsapp-widget'], ['PUT', '/whatsapp-widget/toggle'],
    ];

    for (const [method, path] of endpoints) {
        test(`${method} ${path} requires a token (401)`, async ({ api }) => {
            expect((await api.withoutToken().call(method, path, { label: `${method} ${path} (no token)` })).status()).toBe(401);
        });
    }
});
