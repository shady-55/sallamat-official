import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – تقسيم مجموعة: missing partitioning method
//  لازم 422 validation
// ============================================================
test.describe('API – Snapshot groups @api', () => {

    test('missing partitioning method is rejected (422)', async ({ api }) => {
        const res = await api.post('/snapshot-groups', { group_id: 1, num_groups: 2 }, { label: 'POST snapshot (missing partitioning method)' });
        expect(res.status()).toBe(422);
        const body = await json(res);
        expect(body.key).toBe('validation');
        expect(body.msg).toMatch(/طريقة التقسيم مطلوبة/);
    });
});
