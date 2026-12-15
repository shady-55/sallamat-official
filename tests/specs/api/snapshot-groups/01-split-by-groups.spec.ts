import { test, expect, json, createGroup, customerIds, apiGroupName } from '../../../fixtures/api.fixture';

// ============================================================
//  API – تقسيم مجموعة: POST /snapshot-groups (select_partitioning_method = groups)
//  مجموعة تست فيها 3 عملاء ➜ تتقسم لـ 2 مجموعات:
//   - الاسم الأساسي وبعده "<الاسم> 1"، و created_from = المجموعة الأصلية
//   - مجموع العملاء = 3 ومفيش عميل متكرر
//   - المجموعة الأصلية زي ما هي
//  كل المجموعات بتتمسح بعد التيست
// ============================================================
/** IDs عملاء مجموعة من GET /customer-groups/{id} (customers.data.data – paginated) */
const memberIds = (group: any): number[] => (group.customers?.data?.data ?? []).map((c: { id: number }) => c.id);

test.describe('API – Snapshot groups @api', () => {

    test('split a group into 2 groups', async ({ api }) => {
        const ids = await customerIds(api, 3);
        const source = await createGroup(api, undefined, ids);
        const name = apiGroupName();

        const res = await api.post('/snapshot-groups',
            { select_partitioning_method: 'groups', group_id: source.id, num_groups: 2, name }, { label: 'POST snapshot (2 groups)' });
        expect(res.status()).toBe(200);
        const groups: Array<{ id: number; name: string; num_customers: number; created_from: string }> = (await json(res)).data;
        groups.forEach((g) => api.createdGroupIds.add(g.id));

        expect(groups.length).toBe(2);
        expect(groups.map((g) => g.name).sort()).toEqual([name, `${name} 1`]);
        for (const g of groups) expect(g.created_from).toBe(source.name);
        expect(groups.reduce((s, g) => s + g.num_customers, 0)).toBe(3);

        const members: number[] = [];
        for (const g of groups) {
            const body = (await json(await api.get(`/customer-groups/${g.id}`, { label: 'GET snapshot group' }))).data;
            members.push(...memberIds(body));
        }
        expect(members.sort()).toEqual([...ids].sort());

        const src = (await json(await api.get(`/customer-groups/${source.id}`, { label: 'GET source group' }))).data;
        expect(memberIds(src).sort(), 'Source group changed').toEqual([...ids].sort());
    });
});
