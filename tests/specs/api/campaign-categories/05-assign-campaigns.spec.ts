import { test, expect, json, createCategory, createDraftCampaign } from '../../../fixtures/api.fixture';

// ============================================================
//  API – تصنيفات الحملات: PATCH /campaign-category/{id}/campaigns
//  ربط مسودة بالتصنيف ➜ بتظهر في campaigns بتاعة التصنيف
// ============================================================
test.describe('API – Campaign categories @api', () => {

    test('assign a campaign to a category', async ({ api }) => {
        const category = await createCategory(api);
        const draft = await createDraftCampaign(api);

        const res = await api.call('PATCH', `/campaign-category/${category.id}/campaigns`, { data: { campaigns: [draft.id] }, label: 'PATCH assign campaigns' });
        expect(res.status()).toBe(200);

        const data = (await json(await api.get(`/campaign-category/${category.id}`, { label: 'GET category' }))).data;
        expect(data.campaigns.map((c: { id: number }) => c.id)).toEqual([draft.id]);
    });
});
