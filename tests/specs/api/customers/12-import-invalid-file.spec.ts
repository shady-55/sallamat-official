import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – العملاء: POST /import-customers بملف مش قالب العملاء
//  لازم يترفض (4xx) برسالة الأعمدة الناقصة ومفيش عملاء بيتضافوا
// ============================================================
test.describe('API – Customers @api', () => {

    test('import a file without the template columns is rejected', async ({ api }) => {
        const total = async (label: string) =>
            (await json(await api.get('/customers', { params: { paginate: 1 }, label }))).data.pagination.total_items as number;
        const before = await total('GET customers count before');

        const res = await api.post('/import-customers', undefined, {
            label: 'POST import (wrong file)',
            multipart: { file: { name: 'not-customers.txt', mimeType: 'text/plain', buffer: Buffer.from('hello\nworld') } },
        });
        expect(res.status()).toBeGreaterThanOrEqual(400);
        expect(res.status()).toBeLessThan(500);
        expect((await json(res)).message).toContain('الأعمدة الناقصة');

        expect(await total('GET customers count after'), 'Customers were added from an invalid file').toBe(before);
    });
});
