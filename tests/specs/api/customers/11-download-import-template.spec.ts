import { test, expect } from '../../../fixtures/api.fixture';

// ============================================================
//  API – العملاء: GET /download-template
//  قالب استيراد العملاء ➜ ملف Excel (xlsx) كـ attachment
// ============================================================
test.describe('API – Customers @api', () => {

    test('download the customers import template', async ({ api }) => {
        const res = await api.get('/download-template', { label: 'GET import template' });
        expect(res.status()).toBe(200);
        expect(res.headers()['content-type']).toContain('spreadsheetml');
        expect(res.headers()['content-disposition']).toMatch(/attachment;.*\.xlsx/);
        expect((await res.body()).subarray(0, 2).toString()).toBe('PK');
    });
});
