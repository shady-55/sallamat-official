import { test, expect } from '../../../fixtures/api.fixture';

// ============================================================
//  API – Logs: من غير token ➜ 401
// ============================================================
test.describe('API – Logs @api', () => {

    for (const path of ['/logs/1', '/logs/types/1']) {
        test(`${path} requires a token (401)`, async ({ api }) => {
            expect((await api.withoutToken().get(path, { label: `GET ${path} (no token)` })).status()).toBe(401);
        });
    }
});
