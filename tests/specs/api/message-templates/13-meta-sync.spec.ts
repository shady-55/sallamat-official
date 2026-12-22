import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: POST /message-templates/meta/sync
//  مزامنة القوالب من Meta دلوقتي ➜ 200 و last_synced_at بيتحدّث
// ============================================================
test.describe('API – Message templates @api', () => {

    test('sync templates from Meta now', async ({ api }) => {
        const started = Date.now();
        const res = await api.post('/message-templates/meta/sync', undefined, { label: 'POST meta sync' });
        expect(res.status()).toBe(200);

        const { last_synced_at } = (await json(await api.get('/message-templates/auto-sync', { label: 'GET auto-sync' }))).data;
        expect(last_synced_at, 'last_synced_at is empty after a sync').toBeTruthy();
        expect(Date.parse(last_synced_at), 'last_synced_at was not updated').toBeGreaterThanOrEqual(started - 60_000);
    });
});
