import { test, expect, json, approvedTestTemplates } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: DELETE /message-templates/{id}
//  مسح قالب تست معتمد ➜ 200 وGET بعدها 404
//  (قالب مربوط بحملة بيرجّع 409 ➜ بنجرب اللي بعده)
// ============================================================
test.describe('API – Message templates @api', () => {

    test('delete template', async ({ api }) => {
        const candidates = await approvedTestTemplates(api);
        test.skip(!candidates.length, 'No approved test template');

        let deleted: number | undefined;
        for (const t of candidates.slice(0, 5)) {
            const res = await api.delete(`/message-templates/${t.id}`, undefined, { label: `DELETE template ${t.id}` });
            if (res.status() === 409) continue; // مربوط بحملة
            expect(res.status()).toBe(200);
            deleted = t.id;
            break;
        }
        expect(deleted, 'All candidate templates are linked to campaigns').toBeDefined();

        const show = await api.get(`/message-templates/${deleted}`, { label: 'GET deleted template' });
        expect(show.status(), 'Deleted template is still returned').toBe(404);
    });
});
