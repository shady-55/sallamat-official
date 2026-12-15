import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الدول: pagination
//  الصفحة 1 والصفحة 2 مختلفين، وعدد الصفحات = ceil(الإجمالي / paginate)
// ============================================================
test.describe('API – Locations @api', () => {

    test('countries pagination', async ({ api }) => {
        const page = async (n: number) => (await json(await api.get('/countries', { params: { paginate: 5, page: n }, label: `GET countries page ${n}` }))).data;
        const p1 = await page(1);
        const p2 = await page(2);
        expect(p1.pagination.total_pages).toBe(Math.ceil(p1.pagination.total_items / 5));
        expect(p2.pagination.current_page).toBe(2);
        const ids1 = p1.data.map((c: { id: number }) => c.id);
        for (const c of p2.data) expect(ids1, `Country ${c.id} on both pages`).not.toContain(c.id);
    });
});
