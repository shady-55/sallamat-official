import { test, expect, json, createTemplateRequest } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: POST /message-templates (من غير اسم)
//  name مطلوب ➜ 422
// ============================================================
test.describe('API – Message templates @api', () => {

    test('create template without a name is rejected with 422', async ({ api }) => {
        const res = await createTemplateRequest(api, { name: '' }, 'POST create template (no name)');
        expect(res.status()).toBe(422);
        // الـ API بيرجّع { key: "validation", msg: "اسم القالب مطلوب." }
        const body = await json(res);
        expect(body.key).toBe('validation');
        expect(body.msg, 'Validation message is not about the template name').toMatch(/اسم القالب\s+مطلوب/);
    });
});
