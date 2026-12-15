import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – تقسيم مجموعة: missing source group
//  لازم 422 validation
// ============================================================
test.describe('API – Snapshot groups @api', () => {

    test('missing source group is rejected (422)', async ({ api }) => {
        const res = await api.post('/snapshot-groups', { select_partitioning_method: 'groups', group_id: 999999999, num_groups: 2 }, { label: 'POST snapshot (missing source group)' });
        expect(res.status()).toBe(422);
        const body = await json(res);
        expect(body.key).toBe('validation');
        expect(body.msg).toMatch(/المجموعة الاساسية\s+غير صالح/);
    });
});
