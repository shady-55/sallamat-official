import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – تصنيفات الحملات: POST /campaign-category من غير اسم ➜ 422
// ============================================================
test.describe('API – Campaign categories @api', () => {

    test('create a category without a name fails validation', async ({ api }) => {
        const res = await api.post('/campaign-category', { name: '' }, { label: 'POST category (empty name)' });
        expect(res.status()).toBe(422);
        expect((await json(res)).key).toBe('validation');
    });
});
