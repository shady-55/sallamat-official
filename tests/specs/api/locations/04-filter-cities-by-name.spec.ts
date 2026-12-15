import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – المدن: filter[name]
//  البحث بـ "الرياض" ➜ كل النتايج اسمها فيه الرياض، ومن ضمنها الرياض في السعودية
// ============================================================
test.describe('API – Locations @api', () => {

    test('filter cities by name', async ({ api }) => {
        const res = await api.get('/cities', { params: { 'filter[name]': 'الرياض', paginate: 50 } });
        expect(res.status()).toBe(200);
        const rows = (await json(res)).data.data;
        expect(rows.length).toBeGreaterThan(0);
        for (const c of rows) expect(c.name).toContain('الرياض');
        expect(rows.some((c: { name: string; country: { name: string } }) => c.name === 'الرياض' && c.country?.name === 'السعودية'),
            'Riyadh (Saudi Arabia) not found').toBe(true);
    });
});
