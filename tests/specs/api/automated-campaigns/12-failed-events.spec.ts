import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات التلقائية: GET /automated-campaigns-fail-event-list
//  سجل الأحداث اللي فشلت (paginated)
// ============================================================
test.describe('API – Automated campaigns @api', () => {

    test('failed events list is paginated', async ({ api }) => {
        const res = await api.get('/automated-campaigns-fail-event-list', { params: { paginate: 5 }, label: 'GET failed events' });
        expect(res.status()).toBe(200);
        const { data } = await json(res);

        expect(Array.isArray(data.data)).toBe(true);
        expect(data.data.length).toBeLessThanOrEqual(5);
        expect(data.pagination.per_page).toBe(5);
        expect(data.pagination.total_items).toBeGreaterThanOrEqual(data.data.length);
    });
});
