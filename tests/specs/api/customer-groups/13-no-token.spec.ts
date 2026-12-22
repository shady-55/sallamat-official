import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – مجموعات العملاء: من غير token
//  كل endpoints المجموعات لازم ترجّع 401 من غير Authorization
// ============================================================
test.describe('API – Customer groups @api', () => {

    test('groups endpoints require a token (401)', async ({ api }) => {
        const anon = api.withoutToken();
        expect((await anon.get('/customer-groups', { label: 'GET groups (no token)' })).status()).toBe(401);
        expect((await anon.post('/customer-groups', { name: 'should not be created' }, { label: 'POST group (no token)' })).status()).toBe(401);
    });
});
