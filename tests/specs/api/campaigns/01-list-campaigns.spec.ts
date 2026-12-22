import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات اليدوية: GET /campaign
//  الليست بترجع paginated (data.data + data.pagination) + إحصائيات الحملات (data.statistics)
// ============================================================
test.describe('API – Campaigns @api', () => {

    test('list campaigns returns a paginated list with statistics', { tag: '@smoke' }, async ({ api }) => {
        const res = await api.get('/campaign', { params: { paginate: 5, page: 1 } });
        expect(res.status()).toBe(200);

        const { data } = await json(res);
        expect(data.data.length).toBeLessThanOrEqual(5);
        expect(data.pagination.per_page).toBe(5);
        expect(data.pagination.current_page).toBe(1);
        expect(data.pagination.total_items).toBeGreaterThanOrEqual(data.data.length);

        for (const c of data.data) {
            expect(typeof c.id).toBe('number');
            expect(c.name, `Campaign ${c.id} has no name`).toBeTruthy();
            expect(c.status, `Campaign ${c.id} has no status`).toBeTruthy();
        }

        // الإحصائيات: الإجمالي = عدد كل الحملات
        expect(data.statistics.total_campaigns).toBe(data.pagination.total_items);
        expect(data.statistics.draft_campaigns.count).toBeGreaterThanOrEqual(0);
    });
});
