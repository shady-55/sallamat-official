import { test, expect, json, createGroup, customerIds } from '../../../fixtures/api.fixture';

// ============================================================
//  API – تقسيم مجموعة: num_customers below 2
//  لازم 422 validation
// ============================================================
test.describe('API – Snapshot groups @api', () => {

    test('num_customers below 2 is rejected (422)', async ({ api }) => {
        const source = await createGroup(api, undefined, await customerIds(api, 3));
        const res = await api.post('/snapshot-groups', { select_partitioning_method: 'customers', group_id: source.id, num_customers: 1 }, { label: 'POST snapshot (num_customers below 2)' });
        expect(res.status()).toBe(422);
        const body = await json(res);
        expect(body.key).toBe('validation');
        expect(body.msg).toMatch(/عدد العملاء يجب أن لا يكون أقل من 2/);
    });
});
