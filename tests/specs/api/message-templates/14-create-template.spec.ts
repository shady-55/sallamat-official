import { test, expect, json, createTemplateRequest } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: POST /message-templates (قالب نصي)
//  القالب الجديد بيتبعت لـ Meta ويرجع "قيد المراجعة" (PENDING) ومش قابل للتعديل لحد ما يتعتمد
//  ملحوظة: القالب بيفضل على الأكونت (الـ API مش بيمسح قالب قيد المراجعة) ولما يتعتمد بتستخدمه تستات المسح
// ============================================================
test.describe('API – Message templates @api', () => {

    test('create a text template sends it to Meta for review', async ({ api }) => {
        const res = await createTemplateRequest(api);
        expect(res.status()).toBe(200);
        const created = (await json(res)).data;

        expect(created.id).toBeGreaterThan(0);
        expect(created.meta_status).toBe('PENDING');
        expect(created.is_editable).toBe(false);

        const show = (await json(await api.get(`/message-templates/${created.id}`, { label: 'GET template' }))).data;
        expect(show.name).toBe(created.name);
        expect(show.content).toBe('Automated API template body');
        expect(show.category).toBe('marketing');
        expect(show.language).toBe('ar');
    });
});
