import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – تقسيم مجموعة: invalid partitioning method
//  لازم 422 validation
// ============================================================
test.describe('API – Snapshot groups @api', () => {

    test('invalid partitioning method is rejected (422)', async ({ api }) => {
        const res = await api.post('/snapshot-groups', { select_partitioning_method: 'random', group_id: 1, num_groups: 2 }, { label: 'POST snapshot (invalid partitioning method)' });
        expect(res.status()).toBe(422);
        const body = await json(res);
        expect(body.key).toBe('validation');
        expect(body.msg).toMatch(/طريقة التقسيم غير صالحة/);
    });
});
