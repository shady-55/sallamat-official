import { test, expect, json, createTemplateRequest, listTemplates } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: POST /message-templates (اسم مكرر)
//  اسم قالب موجود ➜ 422
// ============================================================
test.describe('API – Message templates @api', () => {

    test('create template with an existing name is rejected with 422', async ({ api }) => {
        const [existing] = await listTemplates(api, { 'filter[status]': 'approved' });

        const res = await createTemplateRequest(api, { name: existing.name }, 'POST create template (duplicate name)');
        expect(res.status(), `Duplicate template name "${existing.name}" was accepted`).toBe(422);
    });
});
