import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – مجموعات العملاء: GET /customer-groups/{id} (مجموعة مش موجودة)
//  id مش موجود ➜ 404 (مش 500)
// ============================================================
test.describe('API – Customer groups @api', () => {

    test('show a group that does not exist returns 404', async ({ api }) => {
        const res = await api.get('/customer-groups/999999999', { label: 'GET missing group' });
        expect(res.status()).toBe(404);
    });
});
