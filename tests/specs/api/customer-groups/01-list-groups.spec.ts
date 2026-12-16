import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – مجموعات العملاء: GET /customer-groups
//  الليست بترجع paginated وكل مجموعة فيها id و name و count_customers
// ============================================================
test.describe('API – Customer groups @api', () => {

    test('list groups returns a paginated list', { tag: '@smoke' }, async ({ api }) => {
        const res = await api.get('/customer-groups', { params: { paginate: 5, page: 1 } });
        expect(res.status()).toBe(200);

        const page = (await json(res)).data;
        expect(page.current_page).toBe(1);
        expect(Array.isArray(page.data), 'data.data is not an array').toBe(true);
        expect(page.data.length).toBeLessThanOrEqual(5);

        for (const g of page.data) {
            expect(typeof g.id).toBe('number');
            expect(typeof g.name).toBe('string');
            expect(g.count_customers).toBeGreaterThanOrEqual(0);
        }
    });
});
