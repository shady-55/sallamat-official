import { test, expect } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات التلقائية: من غير token ➜ 401
// ============================================================
test.describe('API – Automated campaigns @api', () => {

    test('automated campaign endpoints require a token (401)', async ({ api }) => {
        const anon = api.withoutToken();
        expect((await anon.get('/automated-campaigns', { label: 'GET auto campaigns (no token)' })).status()).toBe(401);
        expect((await anon.post('/automated-campaigns', { name: 'x' }, { label: 'POST auto campaign (no token)' })).status()).toBe(401);
    });
});
