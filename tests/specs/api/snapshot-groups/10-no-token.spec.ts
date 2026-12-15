import { test, expect } from '../../../fixtures/api.fixture';

// ============================================================
//  API – تقسيم مجموعة: من غير token ➜ 401
// ============================================================
test.describe('API – Snapshot groups @api', () => {

    test('snapshot groups require a token (401)', async ({ api }) => {
        const res = await api.withoutToken().post('/snapshot-groups',
            { select_partitioning_method: 'groups', group_id: 1, num_groups: 2 }, { label: 'POST snapshot (no token)' });
        expect(res.status()).toBe(401);
    });
});
