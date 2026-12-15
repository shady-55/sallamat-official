import { test, expect, json, createGroup } from '../../../fixtures/api.fixture';

// ============================================================
//  API – مجموعات العملاء: POST /customer-groups (مع عملاء)
//  مجموعة جديدة ومعاها عملاء موجودين ➜ GET بيرجّع نفس العملاء والعدد
// ============================================================
test.describe('API – Customer groups @api', () => {

    test('create group with customers attaches them', async ({ api }) => {
        const customers = (await json(await api.get('/customers', { params: { paginate: 2 } }))).data.data;
        const ids: number[] = customers.map((c: { id: number }) => c.id);
        expect(ids.length, 'Account has fewer than 2 customers').toBe(2);

        const group = await createGroup(api, undefined, ids);

        const res = await api.get(`/customer-groups/${group.id}`);
        expect(res.status()).toBe(200);
        const text = JSON.stringify(await json(res));
        for (const id of ids) expect(text, `Customer ${id} not in the group`).toContain(`"id":${id}`);
    });
});
