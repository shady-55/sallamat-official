import { test, expect } from '../../fixtures/dashboard.fixture';

// ============================================================
//  🐞 الرئيسية – عدد السلات المتروكة في summary.conversion_rate
//  abandoned_carts_count لازم = cart_count - purchase_orders_count
//  الحالي (15 ديسمبر 2026): cart_count = 2، purchase_orders_count = 0، abandoned_carts_count = 100
//  ➜ الـ API بيرجّع النسبة (100%) مكان العدد. التيست هيفضل Failed لحد ما يتصلح.
// ============================================================
test.describe('Dashboard – Abandoned carts count', () => {
    // بج معروف ➜ المفروض يقع، فمفيش retry (الإعادة بتضيّع وقت ولوجين على الأكونت)
    test.describe.configure({ retries: 0 });

    test('abandoned carts count equals carts minus converted orders', { tag: '@bug' }, async ({ dashboard }) => {
        test.info().annotations.push({
            type: 'bug',
            description: 'BUG-01 (bug-reports/dashboard): summary.conversion_rate.abandoned_carts_count returns the percentage (100) instead of the count (2)',
        });
        const c = dashboard.data.summary.conversion_rate;
        console.table(c);

        expect(c.abandoned_carts_count, 'abandoned_carts_count').toBe(c.cart_count - c.purchase_orders_count);
    });
});
