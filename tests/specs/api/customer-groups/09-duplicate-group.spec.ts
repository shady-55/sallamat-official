import { test, expect, json, findGroupId } from '../../../fixtures/api.fixture';

// ============================================================
//  API – مجموعات العملاء: GET /customer-groups-duplicate/{id}
//  تكرار مجموعة ➜ مجموعة جديدة بنفس الاسم + (مكرر …)
// ============================================================
test.describe('API – Customer groups @api', () => {

    test('duplicate group creates a copy', async ({ api, tempGroup }) => {
        const before: number[] = (await json(await api.get('/customer-groups', { params: { 'filter[name]': tempGroup.name.split(' ').pop()!, paginate: 50 }, label: 'GET groups before' })))
            .data.data.map((g: { id: number }) => g.id);

        const res = await api.get(`/customer-groups-duplicate/${tempGroup.id}`, { label: 'GET duplicate group' });
        expect(res.status()).toBe(200);

        const after: Array<{ id: number; name: string }> = (await json(await api.get('/customer-groups', { params: { 'filter[name]': tempGroup.name.split(' ').pop()!, paginate: 50 }, label: 'GET groups after' })))
            .data.data;
        const copies = after.filter((g) => !before.includes(g.id));
        copies.forEach((g) => api.createdGroupIds.add(g.id)); // تتمسح بعد التيست

        expect(copies.length, 'No new group after duplicate').toBe(1);
        expect(copies[0].name).toContain(tempGroup.name);
        expect(await findGroupId(api, tempGroup.name), 'Original group is gone').toBe(tempGroup.id);
    });
});
