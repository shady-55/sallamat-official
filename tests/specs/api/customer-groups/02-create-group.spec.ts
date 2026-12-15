import { test, expect, json, createGroup } from '../../../fixtures/api.fixture';

// ============================================================
//  API – مجموعات العملاء: POST /customer-groups
//  المجموعة الجديدة بتتعمل وبترجع بنفس الاسم في GET /customer-groups/{id}
// ============================================================
test.describe('API – Customer groups @api', () => {

    test('create group with a unique name', async ({ api }) => {
        const group = await createGroup(api);

        const res = await api.get(`/customer-groups/${group.id}`);
        expect(res.status()).toBe(200);
        const body = await json(res);
        expect(JSON.stringify(body)).toContain(group.name);
    });
});
