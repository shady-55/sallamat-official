import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – العملاء: GET /customers?sort=…
//  الترتيب بتاريخ الإنشاء (تصاعدي وتنازلي) صح
// ============================================================
test.describe('API – Customers @api', () => {

    for (const sort of ['created_at', '-created_at']) {
        test(`sort customers by ${sort}`, async ({ api }) => {
            const res = await api.get('/customers', { params: { sort, paginate: 20 }, label: `GET sort ${sort}` });
            expect(res.status()).toBe(200);
            const dates: number[] = (await json(res)).data.data.map((c: { created_at: string }) => Date.parse(c.created_at));

            const expected = [...dates].sort((a, b) => (sort.startsWith('-') ? b - a : a - b));
            expect(dates, `Not sorted by ${sort}`).toEqual(expected);
        });
    }
});
