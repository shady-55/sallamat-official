import { test, expect, json, createDraftCampaign } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات اليدوية: GET /campaign?filter[status]=مسودة
//  الفلتر بالحالة بيرجّع حملات بالحالة دي بس (ومسودة التست من ضمنها)
// ============================================================
test.describe('API – Campaigns @api', () => {

    test('filter by status returns only campaigns with that status', async ({ api }) => {
        const draft = await createDraftCampaign(api);

        const res = await api.get('/campaign', { params: { 'filter[status]': 'مسودة', paginate: 200 }, label: 'GET drafts' });
        expect(res.status()).toBe(200);
        const rows: Array<{ id: number; status: string }> = (await json(res)).data.data;

        expect(rows.length).toBeGreaterThan(0);
        for (const c of rows) expect(c.status, `Campaign ${c.id} is not a draft`).toBe('مسودة');
        expect(rows.map((c) => c.id), 'Test draft is missing from the drafts filter').toContain(draft.id);
    });
});
