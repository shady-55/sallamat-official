import { test, expect } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات التلقائية: GET /automated-campaigns/{id} لحملة مش موجودة ➜ 404
// ============================================================
test.describe('API – Automated campaigns @api', () => {

    test('show a missing automated campaign returns 404', async ({ api }) => {
        expect((await api.get('/automated-campaigns/999999999', { label: 'GET missing auto campaign' })).status()).toBe(404);
    });
});
