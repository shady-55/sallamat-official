import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الدول: GET /countries
//  ليستة paginated، وكل دولة ليها id واسم وكود من حرفين
// ============================================================
test.describe('API – Locations @api', () => {

    test('list countries', async ({ api }) => {
        const res = await api.get('/countries', { params: { paginate: 50 } });
        expect(res.status()).toBe(200);
        const { data, pagination } = (await json(res)).data;
        expect(pagination.total_items).toBeGreaterThan(0);
        expect(data.length).toBe(Math.min(50, pagination.total_items));
        for (const c of data) {
            expect(c.id).toBeGreaterThan(0);
            expect(c.name, `Country ${c.id} has no name`).toBeTruthy();
            expect(c.code, `Country ${c.id} code`).toMatch(/^[A-Z]{2}$/);
        }
    });
});
