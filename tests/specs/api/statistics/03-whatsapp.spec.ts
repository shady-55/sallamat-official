import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الإحصائيات: GET /statistics/whatsapp
//  إحصائيات واتساب لازم ترجع أرقام مش error
//  🐞 بيرجّع 200 و data = { error: "Invalid x-api-key." } (Failed لحد ما يتصلح)
// ============================================================
test.describe('API – Statistics @api @bug', () => {
    // بج معروف ➜ المفروض يقع، فمفيش retry (الإعادة بتضيّع وقت ولوجين على الأكونت)
    test.describe.configure({ retries: 0 });

    test('whatsapp statistics return data, not an error', async ({ api }) => {
        test.info().annotations.push({ type: 'bug', description: 'GET /statistics/whatsapp returns 200 with data.error "Invalid x-api-key."' });

        const res = await api.get('/statistics/whatsapp');
        expect(res.status()).toBe(200);
        const data = (await json(res)).data;
        expect(data?.error, `WhatsApp statistics failed: ${data?.error}`).toBeUndefined();
    });
});
