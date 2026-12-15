import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الإحصائيات: GET /statistics/summary ⇄ GET /customers
//  عدد جهات الاتصال في الملخص = إجمالي العملاء في ليست العملاء
// ============================================================
test.describe('API – Statistics @api', () => {

    test('summary customers_total matches the customers list', async ({ api }) => {
        const s = (await json(await api.get('/statistics/summary', { label: 'GET summary' }))).data;
        const list = (await json(await api.get('/customers', { params: { paginate: 1 }, label: 'GET customers' }))).data;

        expect(s.customers_total, 'customers_total ≠ customers list total').toBe(list.pagination.total_items);
    });
});
