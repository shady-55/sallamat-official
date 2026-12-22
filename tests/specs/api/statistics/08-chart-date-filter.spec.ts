import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الإحصائيات: GET /statistics/charts-cart-revenue?filter[date]…
//  فلتر التاريخ: فترة فيها داتا بترجّع نفس الشهور، وفترة قديمة مفيهاش داتا بترجّع ليست فاضية
// ============================================================
test.describe('API – Statistics @api', () => {

    test('chart date filter limits the months', async ({ api }) => {
        const all = (await json(await api.get('/statistics/charts-cart-revenue', { label: 'GET chart (default)' }))).data;
        test.skip(!all.length, 'No chart data in the last 365 days');

        const old = await api.get('/statistics/charts-cart-revenue', {
            params: { 'filter[date][from]': '2015-01-01', 'filter[date][to]': '2015-12-31' }, label: 'GET chart (2015)',
        });
        expect(old.status()).toBe(200);
        expect((await json(old)).data, '2015 should have no data').toEqual([]);

        const today = new Date();
        const yearAgo = new Date(today.getTime() - 364 * 24 * 3600 * 1000);
        const ymd = (d: Date) => d.toISOString().slice(0, 10);
        const ranged = await api.get('/statistics/charts-cart-revenue', {
            params: { 'filter[date][from]': ymd(yearAgo), 'filter[date][to]': ymd(today) }, label: 'GET chart (last year)',
        });
        expect(ranged.status()).toBe(200);
        expect((await json(ranged)).data, 'Explicit last-year range ≠ default range').toEqual(all);
    });
});
