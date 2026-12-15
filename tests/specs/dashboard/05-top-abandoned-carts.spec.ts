import { test, expect } from '../../fixtures/dashboard.fixture';
import { DashboardPage } from '../../pages/DashboardPage';

// ============================================================
//  الرئيسية – جدول "أعلى 5 سلال متروكة"
//  كل صف = نفس السلة من /api/statistics/cart (العميل، الرقم، التاريخ، السعر)
//  (عمود "مدة بقاء السلة" ليه تيست لوحده: 09-abandoned-cart-duration)
// ============================================================
test.describe('Dashboard – Top abandoned carts', () => {

    test('top abandoned carts table matches the statistics API', async ({ dashboard }) => {
        const api = dashboard.data.carts;
        const rows = await dashboard.readRows(dashboard.topCartsRows);
        console.table(rows);

        expect(api.length, 'API returns more than 5 carts').toBeLessThanOrEqual(5);
        await expect(dashboard.topCartsRows).toHaveCount(api.length);

        api.forEach((cart, i) => {
            const [customer, date, , price] = rows[i];
            expect(customer).toContain(cart.customer_name);
            expect(customer).toContain(cart.customer_phone);
            expect(date).toContain(cart.date_event_received);
            expect(Math.abs(DashboardPage.number(price) - Number(cart.total)), `Row ${i + 1} price`).toBeLessThan(1);
        });

        // الترتيب: الأغلى الأول
        const totals = api.map((c) => Number(c.total));
        expect(totals).toEqual([...totals].sort((a, b) => b - a));
    });
});
