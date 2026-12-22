import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات التلقائية: GET /automated-campaigns/available-templates
//  القوالب المتاحة للحملات (paginated) – كلها مفعّلة
// ============================================================
test.describe('API – Automated campaigns @api', () => {

    test('available templates are paginated and active', async ({ api }) => {
        const res = await api.get('/automated-campaigns/available-templates', { params: { paginate: 10 }, label: 'GET available templates' });
        expect(res.status()).toBe(200);
        const { data } = await json(res);

        expect(data.data.length).toBeLessThanOrEqual(10);
        expect(data.pagination.per_page).toBe(10);
        for (const t of data.data) {
            expect(t.name, `Template ${t.id} has no name`).toBeTruthy();
            expect(t.is_actived, `Template ${t.id} is not active`).toBe(true);
        }
    });
});
