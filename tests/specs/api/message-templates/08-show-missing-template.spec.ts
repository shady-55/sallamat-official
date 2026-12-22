import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: GET /message-templates/{id} (قالب مش موجود)
//  id مش موجود ➜ 404 (مش 500)
// ============================================================
test.describe('API – Message templates @api', () => {

    test('show a template that does not exist returns 404', async ({ api }) => {
        const res = await api.get('/message-templates/999999999', { label: 'GET missing template' });
        expect(res.status()).toBe(404);
    });
});
