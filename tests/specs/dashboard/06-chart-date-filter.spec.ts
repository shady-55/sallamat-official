import { test, expect } from '../../fixtures/dashboard.fixture';
import { CHARTS, type ChartKey } from '../../pages/DashboardPage';
import { previousMonthDays } from '../../utils/dates';

// ============================================================
//  الرئيسية – فلتر التاريخ على الـ charts
//  من يوم 1 لـ 10 في الشهر اللي فات ➜ "تطبيق" ➜ الـ API بيتبعت بنفس التاريخين ويرجع 200
//  (charts-cart-revenue للسلات المتروكة / charts-cart للعائد)
// ============================================================
test.describe('Dashboard – Charts date filter', () => {

    for (const chart of Object.keys(CHARTS) as ChartKey[]) {
        test(`date filter on "${CHARTS[chart].title}" chart`, async ({ dashboard }) => {
            const [from, to] = previousMonthDays(1, 10);

            const res = await dashboard.filterChart(chart, from, to, 1);
            expect(res.status()).toBe(200);
            const body = await res.json();
            console.log(JSON.stringify(body.data));
            expect(Array.isArray(body.data), 'chart data is not a list').toBe(true);
        });
    }
});
