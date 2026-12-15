import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: PUT /message-templates/auto-sync (قيمة غلط)
//  enabled لازم boolean ➜ غير كده 422
// ============================================================
test.describe('API – Message templates @api', () => {

    test('auto-sync with an invalid value is rejected with 422', async ({ api }) => {
        const before = (await json(await api.get('/message-templates/auto-sync', { label: 'GET auto-sync' }))).data.auto_sync;

        const res = await api.put('/message-templates/auto-sync', { enabled: 'not-a-boolean' }, { label: 'PUT auto-sync (invalid)' });
        expect(res.status()).toBe(422);

        const after = (await json(await api.get('/message-templates/auto-sync', { label: 'GET auto-sync' }))).data.auto_sync;
        expect(after, 'auto_sync changed after an invalid request').toBe(before);
    });
});
