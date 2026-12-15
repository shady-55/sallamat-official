import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الإحصائيات: GET /statistics/orders
//  أعلى العملاء شراءً: 5 بالكتير، مترتبين بالإجمالي من الأكبر، وكل واحد فيه بياناته
// ============================================================
test.describe('API – Statistics @api', () => {

    test('top orders are at most 5 and sorted by total', async ({ api }) => {
        const res = await api.get('/statistics/orders');
        expect(res.status()).toBe(200);
        const rows: Array<{ customer_id: number; customer_name: string; purchased_count: number; total: string }> = (await json(res)).data;

        expect(rows.length).toBeLessThanOrEqual(5);
        for (const r of rows) {
            expect(r.customer_id).toBeGreaterThan(0);
            expect(r.customer_name).toBeTruthy();
            expect(r.purchased_count).toBeGreaterThan(0);
            expect(Number(r.total)).toBeGreaterThan(0);
        }
        const totals = rows.map((r) => Number(r.total));
        expect(totals, 'Not sorted by total (desc)').toEqual([...totals].sort((a, b) => b - a));
    });
});
