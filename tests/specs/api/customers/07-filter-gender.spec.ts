import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – العملاء: GET /customers?filter[gender]=…
//  فلتر النوع بيرجّع النوع ده بس
//  ملحوظة: الفلتر "أنثى" والداتا مخزّنة "انثي" ➜ بنوحّد الهمزات والياء قبل المقارنة (زي الـ UI tests)
// ============================================================
const normalize = (s: string) => (s ?? '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').trim();

test.describe('API – Customers @api', () => {

    for (const gender of ['ذكر', 'أنثى']) {
        test(`filter customers by gender ${gender}`, async ({ api }) => {
            const res = await api.get('/customers', { params: { 'filter[gender]': gender, paginate: 50 }, label: `GET gender ${gender}` });
            expect(res.status()).toBe(200);
            const rows: Array<{ id: number; gender: string }> = (await json(res)).data.data;
            expect(rows.length, `No customers returned for ${gender}`).toBeGreaterThan(0);
            for (const c of rows) expect(normalize(c.gender), `Customer ${c.id}`).toBe(normalize(gender));
        });
    }
});
