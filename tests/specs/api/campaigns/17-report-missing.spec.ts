import { test, expect } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات اليدوية: GET /campaign-report-details/{id} لحملة مش موجودة ➜ 404
// ============================================================
test.describe('API – Campaigns @api', () => {

    test('report of a missing campaign returns 404', async ({ api }) => {
        const res = await api.get('/campaign-report-details/999999999', { label: 'GET missing report' });
        expect(res.status()).toBe(404);
    });
});
