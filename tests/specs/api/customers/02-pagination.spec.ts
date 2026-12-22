import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – العملاء: GET /customers?page=2
//  الصفحة التانية مختلفة عن الأولى (مفيش عميل متكرر)
// ============================================================
test.describe('API – Customers @api', () => {

    test('page 2 returns different customers than page 1', async ({ api }) => {
        const page = async (n: number) => (await json(await api.get('/customers', { params: { paginate: 5, page: n }, label: `GET customers page ${n}` }))).data;
        const p1 = await page(1);
        test.skip(p1.pagination.total_pages < 2, 'Account has only one page of customers');

        const p2 = await page(2);
        expect(p2.pagination.current_page).toBe(2);
        const ids1 = p1.data.map((c: { id: number }) => c.id);
        for (const c of p2.data) expect(ids1, `Customer ${c.id} is on page 1 and page 2`).not.toContain(c.id);
    });
});
