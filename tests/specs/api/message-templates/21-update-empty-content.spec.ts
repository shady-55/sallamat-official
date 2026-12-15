import { test, expect, json, approvedTestTemplates } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: POST /message-templates/{id} (تعديل من غير محتوى)
//  content مطلوب في التعديل ➜ 422 والمحتوى القديم بيفضل
// ============================================================
test.describe('API – Message templates @api', () => {

    test('update template without content is rejected with 422', async ({ api }) => {
        const [t] = await approvedTestTemplates(api);
        test.skip(!t, 'No approved test template');

        const res = await api.post(`/message-templates/${t.id}`, undefined, { label: 'POST update template (no content)', multipart: { content: '' } });
        expect(res.status()).toBe(422);

        const after = (await json(await api.get(`/message-templates/${t.id}`, { label: 'GET template' }))).data;
        expect(after.content, 'Content changed after an invalid update').toBe(t.content);
    });
});
