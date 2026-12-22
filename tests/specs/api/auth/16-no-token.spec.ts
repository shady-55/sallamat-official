import { test, expect } from '../../../fixtures/api.fixture';

// ============================================================
//  API – Authentication: من غير token
//  endpoints التاجر لازم ترجّع 401 من غير Authorization
// ============================================================
test.describe('API – Authentication @api', () => {

    const endpoints: Array<['GET' | 'POST', string]> = [
        ['GET', '/auth/merchant/show'],
        ['GET', '/auth/merchant/profile-details'],
        ['POST', '/auth/merchant/update'],
        ['POST', '/auth/merchant/protected-status'],
        ['POST', '/auth/merchant/change-password'],
        ['POST', '/auth/merchant/logout'],
    ];

    for (const [method, path] of endpoints) {
        test(`${method} ${path} requires a token (401)`, async ({ api }) => {
            const res = await api.withoutToken().call(method, path, { label: `${method} ${path} (no token)` });
            expect(res.status()).toBe(401);
        });
    }
});
