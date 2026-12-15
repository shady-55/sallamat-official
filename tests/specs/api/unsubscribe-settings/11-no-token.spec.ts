import { test, expect } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إلغاء الاشتراك: من غير token ➜ 401
// ============================================================
test.describe('API – Unsubscribe settings @api', () => {

    const endpoints: Array<['GET' | 'POST' | 'PUT', string]> = [
        ['GET', '/unsubscribe-settings'], ['POST', '/unsubscribe-settings'], ['PUT', '/unsubscribe-settings/toggle'],
    ];

    for (const [method, path] of endpoints) {
        test(`${method} ${path} requires a token (401)`, async ({ api }) => {
            expect((await api.withoutToken().call(method, path, { label: `${method} ${path} (no token)` })).status()).toBe(401);
        });
    }
});
