import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: GET /message-templates?page=2
//  الصفحة التانية مختلفة عن الأولى (مفيش قالب متكرر)
// ============================================================
test.describe('API – Message templates @api', () => {

    test('page 2 returns different templates than page 1', async ({ api }) => {
        const page = async (n: number) => (await json(await api.get('/message-templates', { params: { paginate: 5, page: n }, label: `GET templates page ${n}` }))).data;
        const p1 = await page(1);
        test.skip(p1.pagination.total_pages < 2, 'Account has only one page of templates');

        const p2 = await page(2);
        expect(p2.pagination.current_page).toBe(2);
        const ids1 = p1.data.map((t: { id: number }) => t.id);
        for (const t of p2.data) expect(ids1, `Template ${t.id} is on page 1 and page 2`).not.toContain(t.id);
    });
});
