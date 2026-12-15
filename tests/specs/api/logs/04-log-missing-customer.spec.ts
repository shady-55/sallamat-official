import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – سجل العميل: عميل مش موجود (أو مش بتاع التاجر)
//  لازم 404 not_found
// ============================================================
test.describe('API – Logs @api', () => {

    test('log of a missing customer returns 404', async ({ api }) => {
        const res = await api.get('/logs/999999999');
        expect(res.status()).toBe(404);
        expect((await json(res)).key).toBe('not_found');
    });
});
