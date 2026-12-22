import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الإحصائيات: GET /statistics/charts-cart
//  داتا الشارت الشهري (الافتراضي آخر 365 يوم): كل نقطة فيها شهر و amount أرقام مش سالبة
// ============================================================
test.describe('API – Statistics @api', () => {

    test('charts-cart returns monthly points', async ({ api }) => {
        const res = await api.get('/statistics/charts-cart');
        expect(res.status()).toBe(200);
        const points: Array<Record<string, unknown>> = (await json(res)).data;

        expect(Array.isArray(points)).toBe(true);
        expect(points.length, 'More than 12+1 months in the default range').toBeLessThanOrEqual(13);
        for (const p of points) {
            expect(p.date, 'Point has no month').toBeTruthy();
            for (const key of 'amount'.split(',')) expect(Number(p[key]), `${p.date} ${key}`).toBeGreaterThanOrEqual(0);
        }
    });
});
