import { test, expect } from '../../fixtures/dashboard.fixture';
import { DashboardPage } from '../../pages/DashboardPage';

// ============================================================
//  الرئيسية – جدول "أعلى 5 عملاء شراء!"
//  كل صف = نفس العميل من /api/statistics/orders (الاسم، الرقم، التاريخ، عدد مرات الشراء، السعر)
//  ومترتبين من الأعلى للأقل
// ============================================================
test.describe('Dashboard – Top customers', () => {

    test('top customers table matches the statistics API', async ({ dashboard }) => {
        const api = dashboard.data.orders;
        const rows = await dashboard.readRows(dashboard.topCustomersRows);
        console.table(rows);

        expect(api.length, 'API returns more than 5 customers').toBeLessThanOrEqual(5);
        await expect(dashboard.topCustomersRows).toHaveCount(api.length);

        api.forEach((c, i) => {
            const [customer, date, count, price] = rows[i];
            expect(customer).toContain(c.customer_name);
            expect(customer).toContain(c.customer_phone);
            expect(date).toContain(c.latest_order_date);
            expect(DashboardPage.number(count)).toBe(c.purchased_count);
            // الجدول بيعرض السعر من غير كسور (172.08 ➜ 172)
            expect(Math.abs(DashboardPage.number(price) - Number(c.total)), `Row ${i + 1} price`).toBeLessThan(1);
        });

        // الترتيب: الأكتر شراء الأول
        const counts = api.map((c) => c.purchased_count);
        expect(counts).toEqual([...counts].sort((a, b) => b - a));
    });
});
