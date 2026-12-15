import { test, expect, json, firstCustomerId } from '../../../fixtures/api.fixture';

// ============================================================
//  API – سجل العميل: GET /logs/{CustomerId}
//  بيرجّع بيانات العميل نفسه + أرقام الطلبات (مش سالبة) + السجل paginated
// ============================================================
test.describe('API – Logs @api', () => {

    test('customer log dashboard returns the customer and their logs', async ({ api }) => {
        const id = await firstCustomerId(api);
        const res = await api.get(`/logs/${id}`, { params: { paginate: 10 } });
        expect(res.status()).toBe(200);
        const d = (await json(res)).data;

        expect(d.customer?.id).toBe(id);
        for (const k of ['orders_count', 'total_spent', 'avg_order_value', 'campaigns_count']) {
            expect(Number(d[k]), `${k} is negative`).toBeGreaterThanOrEqual(0);
        }
        expect(Array.isArray(d.customer_logs)).toBe(true);
        const page = d.logs?.data;
        expect(Array.isArray(page?.data), 'logs.data.data is not a list').toBe(true);
        expect(page.data.length).toBeLessThanOrEqual(10);
        for (const log of page.data) {
            expect(log.id).toBeGreaterThan(0);
            expect(log.type, 'Log without a type').toBeTruthy();
            expect(log.title, 'Log without a title').toBeTruthy();
        }
    });
});
