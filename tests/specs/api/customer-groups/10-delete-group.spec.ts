import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – مجموعات العملاء: DELETE /customer-groups/{id}
//  المجموعة بتتمسح وGET بعدها مش بيلاقيها
// ============================================================
test.describe('API – Customer groups @api', () => {

    test('delete group', async ({ api, tempGroup }) => {
        const res = await api.delete(`/customer-groups/${tempGroup.id}`, undefined, { label: 'DELETE group' });
        expect(res.status()).toBe(200);

        const show = await api.get(`/customer-groups/${tempGroup.id}`, { label: 'GET deleted group' });
        expect(show.status(), 'Deleted group is still returned').toBe(404);
    });
});
