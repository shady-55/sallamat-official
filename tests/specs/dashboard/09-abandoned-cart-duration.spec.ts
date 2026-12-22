import { test, expect } from '../../fixtures/dashboard.fixture';

// ============================================================
//  🐞 الرئيسية – عمود "مدة بقاء السلة" في جدول أعلى 5 سلال متروكة
//  الـ API (/api/statistics/cart) بيرجّع المدة (days / hours / minutes)، بس الجدول بيعرض "-"
//  التيست هيفضل Failed لحد ما يتصلح.
// ============================================================
test.describe('Dashboard – Abandoned cart duration', () => {
    // بج معروف ➜ المفروض يقع، فمفيش retry (الإعادة بتضيّع وقت ولوجين على الأكونت)
    test.describe.configure({ retries: 0 });

    test('abandoned cart duration is shown when the API returns it', { tag: '@bug' }, async ({ dashboard }) => {
        test.info().annotations.push({
            type: 'bug',
            description: 'BUG-02 (bug-reports/dashboard): Top abandoned carts: "مدة بقاء السلة" shows "-" although the API returns days/hours/minutes',
        });
        const carts = dashboard.data.carts.filter((c) => c.days);
        test.skip(!carts.length, 'No abandoned cart with a duration in the API');

        const rows = await dashboard.readRows(dashboard.topCartsRows);
        console.table(dashboard.data.carts.map((c) => ({ customer: c.customer_name, days: c.days, hours: c.hours, minutes: c.minutes })));

        dashboard.data.carts.forEach((cart, i) => {
            if (!cart.days) return;
            const duration = rows[i][2];
            expect(duration, `Row ${i + 1} (${cart.customer_name}) duration`).not.toBe('-');
            expect(duration, `Row ${i + 1} (${cart.customer_name}) duration`).toContain(String(parseInt(cart.days, 10)));
        });
    });
});
