import { test, expect, json, approvedTestTemplates, listTemplates } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: GET /message-templates/duplicate/{id}
//  تكرار قالب ➜ قالب جديد بنفس المحتوى، والأصلي بيفضل زي ما هو
//  🐞 بيرجّع 500 "حدث خطأ أثناء نسخ قالب الرسالة." ومفيش نسخة بتتعمل (Failed لحد ما يتصلح)
// ============================================================
test.describe('API – Message templates @api @bug', () => {
    // بج معروف ➜ المفروض يقع، فمفيش retry (الإعادة بتضيّع وقت ولوجين على الأكونت)
    test.describe.configure({ retries: 0 });

    test('duplicate template creates a copy', async ({ api }) => {
        test.info().annotations.push({ type: 'bug', description: 'GET /message-templates/duplicate/{id} returns 500 and no copy is created' });
        const [t] = await approvedTestTemplates(api);
        test.skip(!t, 'No approved test template');
        const before = (await listTemplates(api)).map((x) => x.id);

        const res = await api.get(`/message-templates/duplicate/${t.id}`, { label: 'GET duplicate template' });
        expect(res.status(), 'Duplicate template failed on the server').toBe(200);

        const copies = (await listTemplates(api)).filter((x) => !before.includes(x.id));
        expect(copies.length, 'No new template after duplicate').toBe(1);
        expect(copies[0].content).toBe(t.content);
        expect(copies[0].name, 'Copy has no test-template name (would never be cleaned)').toContain('Auto Template');

        const original = await api.get(`/message-templates/${t.id}`, { label: 'GET original' });
        expect(original.status(), 'Original template is gone').toBe(200);
    });
});
