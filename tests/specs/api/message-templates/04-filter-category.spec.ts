import { test, expect, json, listTemplates } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: GET /message-templates?filter[category]=…
//  فلتر التصنيف بيرجّع التصنيف ده بس
// ============================================================
test.describe('API – Message templates @api', () => {

    test('filter templates by category marketing', async ({ api }) => {
        const rows = await listTemplates(api, { 'filter[category]': 'marketing' });
        expect(rows.length, 'No marketing templates returned').toBeGreaterThan(0);
        for (const t of rows) expect(t.category, `Template ${t.id} "${t.name}"`).toBe('marketing');
    });
});
