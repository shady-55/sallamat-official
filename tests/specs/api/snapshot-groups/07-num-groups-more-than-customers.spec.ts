import { test, expect, json, createGroup, customerIds } from '../../../fixtures/api.fixture';

// ============================================================
//  API – تقسيم مجموعة: more groups than customers
//  لازم 422 validation
// ============================================================
test.describe('API – Snapshot groups @api', () => {

    test('more groups than customers is rejected (422)', async ({ api }) => {
        const source = await createGroup(api, undefined, await customerIds(api, 3));
        const res = await api.post('/snapshot-groups', { select_partitioning_method: 'groups', group_id: source.id, num_groups: 10 }, { label: 'POST snapshot (more groups than customers)' });
        expect(res.status()).toBe(422);
        const body = await json(res);
        expect(body.key).toBe('validation');
        expect(body.msg).toMatch(/عدد المجموعات لا يمكن أن يكون أكبر من عدد العملاء/);
    });
});
