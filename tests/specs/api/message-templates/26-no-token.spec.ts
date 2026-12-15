import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: من غير token
//  endpoints القوالب لازم ترجّع 401 من غير Authorization
// ============================================================
test.describe('API – Message templates @api', () => {

    test('templates endpoints require a token (401)', async ({ api }) => {
        const anon = api.withoutToken();
        expect((await anon.get('/message-templates', { label: 'GET templates (no token)' })).status()).toBe(401);
        expect((await anon.get('/message-templates/summary', { label: 'GET summary (no token)' })).status()).toBe(401);
        expect((await anon.post('/message-templates/meta/sync', undefined, { label: 'POST meta sync (no token)' })).status()).toBe(401);
    });
});
