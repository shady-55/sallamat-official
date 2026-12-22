import { test, expect } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات اليدوية: GET /campaign/{id} لحملة مش موجودة ➜ 404
// ============================================================
test.describe('API – Campaigns @api', () => {

    test('show a missing campaign returns 404', async ({ api }) => {
        const res = await api.get('/campaign/999999999', { label: 'GET missing campaign' });
        expect(res.status()).toBe(404);
    });
});
