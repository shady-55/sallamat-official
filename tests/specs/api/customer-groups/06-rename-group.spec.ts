import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – مجموعات العملاء: PUT /customer-groups/{id} (تغيير الاسم)
//  الاسم الجديد بيتحفظ وبيرجع في GET
// ============================================================
test.describe('API – Customer groups @api', () => {

    test('rename group', async ({ api, tempGroup }) => {
        const newName = tempGroup.name.replace('API', 'API Renamed');
        const res = await api.put(`/customer-groups/${tempGroup.id}`, { name: newName }, { label: 'PUT rename group' });
        expect(res.status()).toBe(200);

        const show = JSON.stringify(await json(await api.get(`/customer-groups/${tempGroup.id}`)));
        expect(show).toContain(newName);
    });
});
