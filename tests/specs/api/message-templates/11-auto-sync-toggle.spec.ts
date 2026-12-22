import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: GET + PUT /message-templates/auto-sync
//  قفل/فتح المزامنة التلقائية مع Meta بيتحفظ، وبعدين بنرجّعها زي ما كانت
// ============================================================
test.describe('API – Message templates @api', () => {

    test('toggle automatic template sync and restore it', async ({ api }) => {
        const get = async () => {
            const res = await api.get('/message-templates/auto-sync', { label: 'GET auto-sync' });
            expect(res.status()).toBe(200);
            return (await json(res)).data;
        };
        const set = async (enabled: boolean) => {
            const res = await api.put('/message-templates/auto-sync', { enabled }, { label: `PUT auto-sync ${enabled}` });
            expect(res.status()).toBe(200);
        };

        const original = await get();
        expect(typeof original.auto_sync).toBe('boolean');

        try {
            await set(!original.auto_sync);
            expect((await get()).auto_sync, 'auto_sync was not saved').toBe(!original.auto_sync);
        } finally {
            await set(original.auto_sync);
        }
        expect((await get()).auto_sync, 'auto_sync was not restored').toBe(original.auto_sync);
    });
});
