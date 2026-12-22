import { test, expect } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات اليدوية: من غير token ➜ 401
// ============================================================
test.describe('API – Campaigns @api', () => {

    test('campaign endpoints require a token (401)', async ({ api }) => {
        const anon = api.withoutToken();
        expect((await anon.get('/campaign', { label: 'GET campaigns (no token)' })).status()).toBe(401);
        expect((await anon.post('/campaign', { name: 'x' }, { label: 'POST campaign (no token)' })).status()).toBe(401);
        expect((await anon.delete('/delete-campaigns-list', { ids: [999999999] }, { label: 'DELETE campaigns (no token)' })).status()).toBe(401);
    });
});
