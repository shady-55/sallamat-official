import { test, expect, json, firstCustomerId } from '../../../fixtures/api.fixture';

// ============================================================
//  API – سجل تغيير نوع العميل: GET /logs/types/{CustomerId}
//  ليستة، وكل عنصر title = type_changed وفيه النوع الجديد
// ============================================================
test.describe('API – Logs @api', () => {

    test('customer type-change logs', async ({ api }) => {
        const id = await firstCustomerId(api);
        const res = await api.get(`/logs/types/${id}`);
        expect(res.status()).toBe(200);
        const rows = (await json(res)).data;
        expect(Array.isArray(rows)).toBe(true);
        for (const r of rows) {
            expect(r.title).toBe('type_changed');
            expect(r.data, 'Type change without the new type').toBeTruthy();
        }
    });
});
