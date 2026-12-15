import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – المدن: GET /cities
//  كل مدينة ليها اسم ودولة، و country.id = country_id
// ============================================================
test.describe('API – Locations @api', () => {

    test('list cities', async ({ api }) => {
        const res = await api.get('/cities', { params: { paginate: 50 } });
        expect(res.status()).toBe(200);
        const { data, pagination } = (await json(res)).data;
        expect(pagination.total_items).toBeGreaterThan(0);
        for (const c of data) {
            expect(c.name, `City ${c.id} has no name`).toBeTruthy();
            expect(c.country?.id, `City ${c.id} country`).toBe(c.country_id);
        }
    });
});
