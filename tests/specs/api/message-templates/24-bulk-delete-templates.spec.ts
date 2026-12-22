import { test, expect, approvedTestTemplates, linkedTemplateIds } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: DELETE /delete-message-templates-list
//  مسح قالبين تست معتمدين مرة واحدة ➜ الاتنين بيختفوا
// ============================================================
test.describe('API – Message templates @api', () => {

    test('bulk delete templates', async ({ api }) => {
        // القوالب اللي مش مربوطة بأي حملة ظاهرة الأول (الـ bulk بيرفض الكل لو واحد مربوط ➜ 409)
        const linked = await linkedTemplateIds(api);
        const all = await approvedTestTemplates(api);
        const candidates = [...all.filter((t) => !linked.has(t.id)), ...all.filter((t) => linked.has(t.id))];
        test.skip(candidates.length < 2, 'Need 2 approved test templates');

        for (let i = 0; i + 1 < Math.min(candidates.length, 8); i += 2) {
            const ids = [candidates[i].id, candidates[i + 1].id];
            const res = await api.delete('/delete-message-templates-list', { ids }, { label: 'DELETE templates list' });
            if (res.status() === 409) continue;
            expect(res.status()).toBe(200);

            for (const id of ids) {
                const show = await api.get(`/message-templates/${id}`, { label: `GET deleted template ${id}` });
                expect(show.status(), `Template ${id} still exists`).toBe(404);
            }
            return;
        }
        test.skip(true, 'Every approved test template is linked to a campaign (pool used up – wait for Meta to approve new "Auto Template API" ones)');
    });
});
