import { test, expect, json, listTemplates } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: GET /message-templates/{id}
//  تفاصيل القالب = نفس بياناته في الليست
// ============================================================
test.describe('API – Message templates @api', () => {

    test('show template by id', async ({ api }) => {
        const [first] = await listTemplates(api, { 'filter[status]': 'approved' });

        const res = await api.get(`/message-templates/${first.id}`, { label: 'GET template' });
        expect(res.status()).toBe(200);
        const t = (await json(res)).data;
        expect(t.id).toBe(first.id);
        expect(t.name).toBe(first.name);
        expect(t.content).toBe(first.content);
        expect(t.meta_status).toBe(first.meta_status);
    });
});
