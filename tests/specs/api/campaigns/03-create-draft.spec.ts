import { test, expect, createDraftCampaign, getCampaign } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات اليدوية: POST /campaign (save_as_draft: true)
//  المسودة بتتحفظ بحالة "مسودة" ومش بتتبعت (بتتمسح بعد التيست)
// ============================================================
test.describe('API – Campaigns @api', () => {

    test('create a draft campaign', async ({ api }) => {
        const draft = await createDraftCampaign(api);

        const shown = await getCampaign(api, draft.id);
        expect(shown.id).toBe(draft.id);
        expect(shown.name).toBe(draft.name);
        expect(shown.status).toBe('مسودة');
        expect(shown.can_edit, 'Draft should be editable').toBe(true);
    });
});
