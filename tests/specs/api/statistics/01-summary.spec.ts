import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الإحصائيات: GET /statistics/summary
//  كروت الرئيسية: كل الأرقام موجودة ومش سالبة، ونسب السلات المحوّلة + المتروكة = 100%
// ============================================================
test.describe('API – Statistics @api', () => {

    test('summary KPIs are complete and consistent', { tag: '@smoke' }, async ({ api }) => {
        const res = await api.get('/statistics/summary');
        expect(res.status()).toBe(200);
        const s = (await json(res)).data;
        const pct = (v: string) => Number(String(v).replace('%', ''));

        expect(s.customers_total).toBeGreaterThanOrEqual(0);
        expect(Number(s.cart_amount)).toBeGreaterThanOrEqual(0);
        expect(Number(s.purchase_orders_amount)).toBeGreaterThanOrEqual(0);
        expect(s.purchase_orders_count).toBeGreaterThanOrEqual(0);
        expect(s.visitor_count).toBeGreaterThanOrEqual(0);

        const c = s.conversion_rate;
        expect(c.cart_count).toBeGreaterThanOrEqual(0);
        expect(pct(c.converted_carts_percentage) + pct(c.abandoned_carts_percentage), 'converted % + abandoned % ≠ 100').toBe(100);

        const t = s.target_percentage;
        expect(t.target).toBeGreaterThan(0);
        expect(pct(t.achieved_percentage)).toBeGreaterThanOrEqual(0);
    });
});
