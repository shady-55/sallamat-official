import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات التلقائية: GET /automated-campaigns
//  الليست paginated وكل حملة فيها الحدث والقالب وحالة التفعيل
// ============================================================
test.describe('API – Automated campaigns @api', () => {

    test('list automated campaigns returns a paginated list', { tag: '@smoke' }, async ({ api }) => {
        const res = await api.get('/automated-campaigns', { params: { paginate: 5, page: 1 } });
        expect(res.status()).toBe(200);

        const { data } = await json(res);
        expect(data.data.length).toBeLessThanOrEqual(5);
        expect(data.pagination.per_page).toBe(5);
        expect(data.pagination.total_items).toBeGreaterThanOrEqual(data.data.length);

        for (const c of data.data) {
            expect(typeof c.id).toBe('number');
            expect(c.event_name, `Auto campaign ${c.id} has no event`).toBeTruthy();
            expect(typeof c.is_active, `Auto campaign ${c.id} is_active`).toBe('boolean');
            expect(c.first_reminder_delay, `Auto campaign ${c.id} has no delay`).toBeTruthy();
        }
    });
});
