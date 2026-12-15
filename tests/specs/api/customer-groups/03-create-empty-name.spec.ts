import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – مجموعات العملاء: POST /customer-groups (اسم فاضي)
//  من غير اسم ➜ 422 ومفيش مجموعة بتتعمل
// ============================================================
test.describe('API – Customer groups @api', () => {

    test('create group with an empty name is rejected with 422', async ({ api }) => {
        const res = await api.post('/customer-groups', { name: '' }, { label: 'POST create group (empty name)' });
        expect(res.status()).toBe(422);

        const body = await json(res);
        expect(JSON.stringify(body.errors ?? body), 'No validation error for "name"').toContain('name');
    });
});
