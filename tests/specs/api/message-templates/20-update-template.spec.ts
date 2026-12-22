import { test, expect, json, approvedTestTemplates } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: POST /message-templates/{id} (تعديل)
//  تعديل محتوى قالب تست معتمد ➜ المحتوى الجديد بيتحفظ والقالب بيرجع لـ Meta للمراجعة
// ============================================================
test.describe('API – Message templates @api', () => {

    test('update template content', async ({ api }) => {
        const [t] = await approvedTestTemplates(api);
        test.skip(!t, 'No approved test template');
        const full = (await json(await api.get(`/message-templates/${t.id}`, { label: 'GET template' }))).data;

        const content = `Updated by API ${Date.now()}`;
        const res = await api.post(`/message-templates/${t.id}`, undefined, {
            label: 'POST update template',
            multipart: {
                content,
                header_type: full.header_type,
                ...(full.header_type === 'text' && full.header_text ? { header_text: full.header_text } : {}),
                ...(full.footer_text ? { footer_text: full.footer_text } : {}),
            },
        });
        expect(res.status()).toBe(200);

        const after = (await json(await api.get(`/message-templates/${t.id}`, { label: 'GET template' }))).data;
        expect(after.content).toBe(content);
        expect(after.name, 'Name changed on update').toBe(t.name);
        expect(after.header_type, 'Header type changed on update').toBe(full.header_type);
    });
});
