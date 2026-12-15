import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – مجموعات العملاء: PUT /customer-groups/{id} (إضافة عملاء) + DELETE /delete-customer-groups-list/{id}
//  إضافة عميل للمجموعة وبعدين شيله ➜ count_customers بيزيد وبيرجع
// ============================================================
test.describe('API – Customer groups @api', () => {

    test('add a customer to a group then remove it', async ({ api, tempGroup }) => {
        const customerId: number = (await json(await api.get('/customers', { params: { paginate: 1 } }))).data.data[0].id;
        const count = async () => {
            const res = await api.get(`/customer-groups/${tempGroup.id}`, { label: 'GET group' });
            expect(res.status()).toBe(200);
            return JSON.stringify(await json(res)).includes(`"id":${customerId}`);
        };

        const add = await api.put(`/customer-groups/${tempGroup.id}`, { customers: [customerId] }, { label: 'PUT add customer' });
        expect(add.status()).toBe(200);
        expect(await count(), 'Customer was not added to the group').toBe(true);

        const remove = await api.delete(`/delete-customer-groups-list/${tempGroup.id}`, { customerIds: [customerId] }, { label: 'DELETE remove customer' });
        expect(remove.status()).toBe(200);
        expect(await count(), 'Customer is still in the group').toBe(false);
    });
});
