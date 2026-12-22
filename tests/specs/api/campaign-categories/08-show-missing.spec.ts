import { test, expect } from '../../../fixtures/api.fixture';

// ============================================================
//  API – تصنيفات الحملات: GET /campaign-category/{id} لتصنيف مش موجود ➜ 404
// ============================================================
test.describe('API – Campaign categories @api', () => {

    test('show a missing category returns 404', async ({ api }) => {
        expect((await api.get('/campaign-category/999999999', { label: 'GET missing category' })).status()).toBe(404);
    });
});
