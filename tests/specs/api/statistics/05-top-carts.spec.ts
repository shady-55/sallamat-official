import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الإحصائيات: GET /statistics/cart
//  أعلى السلات المتروكة: 5 بالكتير، مترتبة بالإجمالي من الأكبر، وكل سلة فيها العميل والمدة
// ============================================================
test.describe('API – Statistics @api', () => {

    test('top carts are at most 5 and sorted by total', async ({ api }) => {
        const res = await api.get('/statistics/cart');
        expect(res.status()).toBe(200);
        const rows: Array<{ customer_id: number; customer_name: string; total: number; days: string; date_event_received: string }> = (await json(res)).data;

        expect(rows.length).toBeLessThanOrEqual(5);
        for (const r of rows) {
            expect(r.customer_id).toBeGreaterThan(0);
            expect(r.customer_name).toBeTruthy();
            expect(Number(r.total)).toBeGreaterThan(0);
            expect(r.days, 'Cart has no duration').toBeTruthy();
            expect(Number.isNaN(Date.parse(r.date_event_received)), 'Invalid date_event_received').toBe(false);
        }
        const totals = rows.map((r) => Number(r.total));
        expect(totals, 'Not sorted by total (desc)').toEqual([...totals].sort((a, b) => b - a));
    });
});
