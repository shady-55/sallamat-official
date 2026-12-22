import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – العملاء: GET /customers
//  الليست بترجع paginated (data.data + data.pagination) وكل عميل فيه البيانات الأساسية
// ============================================================
test.describe('API – Customers @api', () => {

    test('list customers returns a paginated list', { tag: '@smoke' }, async ({ api }) => {
        const res = await api.get('/customers', { params: { paginate: 5, page: 1 } });
        expect(res.status()).toBe(200);

        const { data } = await json(res);
        expect(data.data.length).toBeLessThanOrEqual(5);
        expect(data.pagination.per_page).toBe(5);
        expect(data.pagination.current_page).toBe(1);
        expect(data.pagination.total_items).toBeGreaterThanOrEqual(data.data.length);

        for (const c of data.data) {
            expect(typeof c.id).toBe('number');
            expect(c.mobile, `Customer ${c.id} has no mobile`).toBeTruthy();
            expect(c.is_blacklist, `Blacklisted customer ${c.id} in the main list`).toBe(false);
        }
    });
});
