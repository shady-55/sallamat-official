import { test, expect, json, listTemplates } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: GET /message-templates?filter[search]=… (اسم كامل)
//  البحث باسم القالب كامل (فيه مسافات) بيرجّعه
// ============================================================
test.describe('API – Message templates @api', () => {

    test('search templates by full name', async ({ api }) => {
        const target = (await listTemplates(api)).find((t) => t.name.includes(' '));
        test.skip(!target, 'No template with a space in its name');

        const rows = await listTemplates(api, { 'filter[search]': target!.name });
        expect(rows.map((t) => t.id), `"${target!.name}" not found by its full name`).toContain(target!.id);
    });
});
