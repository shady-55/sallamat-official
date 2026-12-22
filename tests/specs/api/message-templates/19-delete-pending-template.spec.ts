import { test, expect, json, listTemplates } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: DELETE /message-templates/{id} (قالب قيد المراجعة)
//  قالب لسه عند Meta للمراجعة مينفعش يتمسح ➜ 422 والقالب بيفضل موجود
// ============================================================
test.describe('API – Message templates @api', () => {

    test('delete a pending template is rejected', async ({ api }) => {
        const pending = (await listTemplates(api, { 'filter[status]': 'pending' })).find((t) => t.name.startsWith('Auto Template'));
        test.skip(!pending, 'No pending test template right now (run 14-create-template first)');

        const res = await api.delete(`/message-templates/${pending!.id}`, undefined, { label: 'DELETE pending template' });
        expect(res.status()).toBe(422);

        const show = await api.get(`/message-templates/${pending!.id}`, { label: 'GET template' });
        expect(show.status(), 'Pending template was deleted').toBe(200);
    });
});
