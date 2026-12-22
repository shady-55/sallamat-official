import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – مجموعات العملاء: POST /customer-groups (اسم مكرر)
//  اسم المجموعة لازم يبقى unique للتاجر ➜ نفس الاسم تاني = 422
// ============================================================
test.describe('API – Customer groups @api', () => {

    test('create group with a duplicate name is rejected with 422', async ({ api, tempGroup }) => {
        const res = await api.post('/customer-groups', { name: tempGroup.name }, { label: 'POST create group (duplicate)' });
        if (res.ok()) {
            // اتعملت نسخة غلط ➜ نسجّل كل المجموعات اللي بنفس الاسم عشان تتمسح بعد التيست
            const rows = (await json(await api.get('/customer-groups', {
                params: { 'filter[name]': tempGroup.name.split(' ').pop()!, paginate: 50 }, label: 'GET duplicates',
            }))).data.data as Array<{ id: number; name: string }>;
            rows.filter((g) => g.name === tempGroup.name).forEach((g) => api.createdGroupIds.add(g.id));
        }

        expect(res.status(), 'Duplicate group name was accepted').toBe(422);
    });
});
