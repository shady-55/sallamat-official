import { test, expect, json, createGroup, customerIds } from '../../../fixtures/api.fixture';

// ============================================================
//  API – تقسيم مجموعة: select_partitioning_method = customers
//  3 عملاء و num_customers = 2 ➜ مجموعتين (2 + 1)
//  من غير name ➜ اسم المجموعة الأصلية + رقم ("<الاسم> 1" و "<الاسم> 2")
// ============================================================
test.describe('API – Snapshot groups @api', () => {

    test('split a group by customers per group', async ({ api }) => {
        const source = await createGroup(api, undefined, await customerIds(api, 3));

        const res = await api.post('/snapshot-groups',
            { select_partitioning_method: 'customers', group_id: source.id, num_customers: 2 }, { label: 'POST snapshot (2 per group)' });
        expect(res.status()).toBe(200);
        const groups: Array<{ id: number; name: string; num_customers: number }> = (await json(res)).data;
        groups.forEach((g) => api.createdGroupIds.add(g.id));

        expect(groups.length).toBe(2);
        expect(groups.map((g) => g.num_customers).sort()).toEqual([1, 2]);
        expect(groups.map((g) => g.name).sort()).toEqual([`${source.name} 1`, `${source.name} 2`]);
    });
});
