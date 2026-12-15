import { test, expect, json, listTemplates } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: GET /message-templates?filter[search]=… (مفيش نتايج)
//  نص مش موجود ➜ 200 وليست فاضية
// ============================================================
test.describe('API – Message templates @api', () => {

    test('search with no match returns an empty list', async ({ api }) => {
        const rows = await listTemplates(api, { 'filter[search]': `no-such-template-${Date.now()}` });
        expect(rows).toEqual([]);
    });
});
