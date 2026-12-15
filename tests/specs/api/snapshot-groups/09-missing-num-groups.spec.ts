import { test, expect, json, createGroup, customerIds } from '../../../fixtures/api.fixture';

// ============================================================
//  API – تقسيم مجموعة: missing num_groups
//  لازم 422 validation
// ============================================================
test.describe('API – Snapshot groups @api', () => {

    test('missing num_groups is rejected (422)', async ({ api }) => {
        const source = await createGroup(api, undefined, await customerIds(api, 3));
        const res = await api.post('/snapshot-groups', { select_partitioning_method: 'groups', group_id: source.id }, { label: 'POST snapshot (missing num_groups)' });
        expect(res.status()).toBe(422);
        const body = await json(res);
        expect(body.key).toBe('validation');
        expect(body.msg).toMatch(/عدد المجموعات مطلوب/);
    });
});
