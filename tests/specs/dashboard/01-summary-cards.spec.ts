import { test, expect } from '../../fixtures/dashboard.fixture';
import { DashboardPage, SUMMARY_CARDS } from '../../pages/DashboardPage';

// ============================================================
//  الرئيسية – كروت الإحصائيات اللي فوق
//  كل كارت لازم يعرض نفس الرقم اللي راجع من /api/statistics/summary
// ============================================================
test.describe('Dashboard – Summary cards', () => {

    test('summary cards show the values from the statistics API', async ({ dashboard }) => {
        const s = dashboard.data.summary;
        console.table({
            contacts: s.customers_total,
            activeCarts: s.conversion_rate.cart_count,
            cartsValue: s.cart_amount,
            conversions: s.purchase_orders_amount,
            visitors: s.visitor_count,
        });

        await expect(dashboard.cardValue(SUMMARY_CARDS.contacts)).toHaveText(String(s.customers_total));
        await expect(dashboard.cardValue(SUMMARY_CARDS.activeCarts)).toHaveText(String(s.conversion_rate.cart_count));
        await expect(dashboard.cardValue(SUMMARY_CARDS.cartsValue)).toContainText(s.cart_amount);
        await expect(dashboard.cardValue(SUMMARY_CARDS.cartsValue)).toContainText('ر.س');
        await expect(dashboard.cardValue(SUMMARY_CARDS.conversions)).toContainText(s.purchase_orders_amount);
        await expect(dashboard.cardValue(SUMMARY_CARDS.visitors)).toHaveText(String(s.visitor_count));

        // مفيش قيمة سالبة أو مش رقم
        for (const title of Object.values(SUMMARY_CARDS)) {
            const value = DashboardPage.number(await dashboard.cardValue(title).innerText());
            expect(value, `${title} is not a valid number`).toBeGreaterThanOrEqual(0);
        }
    });
});
