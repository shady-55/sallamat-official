import { test, expect } from '../../../fixtures/api.fixture';

// ============================================================
//  API – تصنيفات الحملات: من غير token ➜ 401
// ============================================================
test.describe('API – Campaign categories @api', () => {

    test('category endpoints require a token (401)', async ({ api }) => {
        const anon = api.withoutToken();
        expect((await anon.get('/campaign-category', { label: 'GET categories (no token)' })).status()).toBe(401);
        expect((await anon.post('/campaign-category', { name: 'x' }, { label: 'POST category (no token)' })).status()).toBe(401);
    });
});
