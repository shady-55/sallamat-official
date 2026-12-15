import { test, expect, json, approvedTestTemplates } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: DELETE /delete-message-templates-list
//  مسح قالبين تست معتمدين مرة واحدة ➜ الاتنين بيختفوا
// ============================================================
test.describe('API – Message templates @api', () => {

    test('bulk delete templates', async ({ api }) => {
        const candidates = await approvedTestTemplates(api);
        test.skip(candidates.length < 2, 'Need 2 approved test templates');

        // قالبين مش مربوطين بحملات (الـ bulk بيرفض الكل لو واحد مربوط ➜ 409)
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
        throw new Error('Every pair of candidate templates is linked to a campaign');
    });
});
