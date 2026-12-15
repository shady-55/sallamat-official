import { test, expect, json, createTemplateRequest } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: POST /message-templates (تصنيف غلط)
//  category لازم marketing / utility / authentication ➜ غير كده 422
// ============================================================
test.describe('API – Message templates @api', () => {

    test('create template with an invalid category is rejected with 422', async ({ api }) => {
        const res = await createTemplateRequest(api, { category: 'not-a-category' }, 'POST create template (invalid category)');
        expect(res.status()).toBe(422);
        expect(JSON.stringify(await json(res)), 'No validation error for "category"').toContain('category');
    });
});
