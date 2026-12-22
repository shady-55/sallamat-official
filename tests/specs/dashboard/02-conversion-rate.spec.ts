import { test, expect } from '../../fixtures/dashboard.fixture';

// ============================================================
//  الرئيسية – معدل التحويل
//  عدد السلات اللي اتحولت لطلبات + النسبة ➜ نفس اللي في summary.conversion_rate
//  والنسبتين (تحويل + متروكة) مجموعهم 100%
// ============================================================
const pct = (text: string) => Number(text.replace('%', ''));

test.describe('Dashboard – Conversion rate', () => {

    test('conversion rate matches the statistics API', async ({ dashboard }) => {
        const c = dashboard.data.summary.conversion_rate;
        console.table(c);

        await expect(dashboard.conversionValue('السلات التي تم تحويلها إلى طلبات ناجحة'))
            .toHaveText(String(c.purchase_orders_count));
        await expect(dashboard.conversionValue('معدلات التحويل الناجحة للطلبات'))
            .toHaveText(String(pct(c.converted_carts_percentage)));

        // المحوّل مش ممكن يبقى أكتر من عدد السلات
        expect(c.purchase_orders_count).toBeLessThanOrEqual(c.cart_count);
        if (c.cart_count > 0) {
            expect(pct(c.converted_carts_percentage) + pct(c.abandoned_carts_percentage)).toBeCloseTo(100, 0);
        }
    });
});
