import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – مدن دولة: GET /cities/{countryId}
//  كل المدن country_id بتاعها = الدولة المطلوبة (السعودية)
// ============================================================
test.describe('API – Locations @api', () => {

    test('cities of one country', async ({ api }) => {
        const countries = (await json(await api.get('/countries', { params: { paginate: 500 }, label: 'GET countries' }))).data.data;
        const saudi = countries.find((c: { code: string }) => c.code === 'SA');
        expect(saudi, 'Saudi Arabia (SA) not in the countries list').toBeTruthy();

        const res = await api.get(`/cities/${saudi.id}`, { params: { paginate: 100 } });
        expect(res.status()).toBe(200);
        const rows = (await json(res)).data.data;
        expect(rows.length).toBeGreaterThan(0);
        for (const c of rows) expect(c.country_id, `City ${c.id} is from another country`).toBe(saudi.id);
    });
});
