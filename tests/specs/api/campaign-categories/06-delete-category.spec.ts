import { test, expect, createCategory, createDraftCampaign, getCampaign } from '../../../fixtures/api.fixture';

// ============================================================
//  API – تصنيفات الحملات: DELETE /campaign-category/{id}
//  مسح التصنيف ➜ 404 بعدها، والحملات اللي كانت فيه مش بتتمسح
// ============================================================
test.describe('API – Campaign categories @api', () => {

    test('delete a category keeps its campaigns', async ({ api }) => {
        const category = await createCategory(api);
        const draft = await createDraftCampaign(api);
        const assign = await api.call('PATCH', `/campaign-category/${category.id}/campaigns`, { data: { campaigns: [draft.id] }, label: 'PATCH assign campaigns' });
        expect(assign.status()).toBe(200);

        const res = await api.delete(`/campaign-category/${category.id}`, undefined, { label: 'DELETE category' });
        expect(res.status()).toBe(200);
        expect((await api.get(`/campaign-category/${category.id}`, { label: 'GET deleted category' })).status()).toBe(404);

        expect((await getCampaign(api, draft.id, 'GET campaign after category delete')).id, 'Campaign was deleted with its category').toBe(draft.id);
    });
});
