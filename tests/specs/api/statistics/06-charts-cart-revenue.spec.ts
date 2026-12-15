import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الإحصائيات: GET /statistics/charts-cart-revenue
//  داتا الشارت الشهري (الافتراضي آخر 365 يوم): كل نقطة فيها شهر و cart_count و order_count أرقام مش سالبة
// ============================================================
test.describe('API – Statistics @api', () => {

    test('charts-cart-revenue returns monthly points', async ({ api }) => {
        const res = await api.get('/statistics/charts-cart-revenue');
        expect(res.status()).toBe(200);
        const points: Array<Record<string, unknown>> = (await json(res)).data;

        expect(Array.isArray(points)).toBe(true);
        expect(points.length, 'More than 12+1 months in the default range').toBeLessThanOrEqual(13);
        for (const p of points) {
            expect(p.date, 'Point has no month').toBeTruthy();
            for (const key of 'cart_count,order_count'.split(',')) expect(Number(p[key]), `${p.date} ${key}`).toBeGreaterThanOrEqual(0);
        }
    });
});
