import { test, expect, json, createTemplateRequest } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: POST /message-templates (من غير محتوى)
//  content مطلوب ➜ 422 ومفيش قالب بيتعمل
// ============================================================
test.describe('API – Message templates @api', () => {

    test('create template without content is rejected with 422', async ({ api }) => {
        const res = await createTemplateRequest(api, { content: '' }, 'POST create template (no content)');
        expect(res.status()).toBe(422);
        // الـ API بيرجّع { key: "validation", msg: "نص الرسالة  مطلوب." } (من غير errors لكل حقل)
        const body = await json(res);
        expect(body.key).toBe('validation');
        expect(body.msg, 'Validation message is not about the message text').toMatch(/نص الرسالة\s+مطلوب/);
    });
});
