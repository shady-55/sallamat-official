import { test, expect, json, createGroup, findGroupId } from '../../../fixtures/api.fixture';

// ============================================================
//  API – مجموعات العملاء: DELETE /delete-groups-list (مسح أكتر من مجموعة)
//  مجموعتين بيتمسحوا مرة واحدة
// ============================================================
test.describe('API – Customer groups @api', () => {

    test('bulk delete groups', async ({ api }) => {
        const a = await createGroup(api);
        const b = await createGroup(api);

        const res = await api.delete('/delete-groups-list', { ids: [a.id, b.id] }, { label: 'DELETE groups list' });
        expect(res.status()).toBe(200);

        expect(await findGroupId(api, a.name), `"${a.name}" still exists`).toBeUndefined();
        expect(await findGroupId(api, b.name), `"${b.name}" still exists`).toBeUndefined();
    });
});
