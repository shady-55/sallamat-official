import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحماية: POST /auth/merchant/protected-status
//  بنعكس حالة الحماية ونتأكد إنها اتغيرت في /show، وبعدين بترجع زي ما كانت
// ============================================================
test.describe('API – Authentication @api', () => {

    test('toggle protection status', async ({ api }) => {
        const show = (await json(await api.get('/auth/merchant/show', { label: 'GET show (before)' }))).data;
        test.skip(!show.plan?.has_protection, 'Current plan has no protection feature');
        const original: boolean = show.protection_status;

        try {
            const res = await api.post('/auth/merchant/protected-status', { status: !original }, { label: 'POST protection' });
            expect(res.status()).toBe(200);
            expect((await json(res)).data.protection_status).toBe(!original);
            expect((await json(await api.get('/auth/merchant/show', { label: 'GET show (after)' }))).data.protection_status).toBe(!original);
        } finally {
            const back = await api.post('/auth/merchant/protected-status', { status: original }, { label: 'POST restore protection' });
            expect(back.status(), 'Couldn\'t restore the protection status').toBe(200);
        }
    });
});
