import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إعدادات الإعلانات: POST /upload-file-js (من غير ملف)
//  الـ endpoint ده بيستبدل ملف JS على السيرفر نفسه (salamatPlugin / whatsappWidget)
//  ⚠️ عشان كده بنختبر الـ validation بس – مفيش ملف حقيقي بيترفع أبدًا
// ============================================================
test.describe('API – Ads settings @api', () => {

    test('upload JS template without a file is rejected with 422', async ({ api }) => {
        const res = await api.post('/upload-file-js', undefined, { label: 'POST upload-file-js (no file)', multipart: { file_name: 'salamatplugin' } });
        expect(res.status()).toBe(422);
    });
});
