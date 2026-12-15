import { test, expect, json } from '../../../fixtures/api.fixture';
import { SallamatApi } from '../../../utils/apiClient';
import testData from '../../../testdata/testdata.json';

// ============================================================
//  API – تسجيل الخروج: POST /auth/merchant/logout
//  بنعمل login بـ token تاني ونعمله logout ➜ الـ token ده يبطل (401)
//  والـ token الأساسي بتاع الرن يفضل شغال (logout بيلغي الـ token الحالي بس)
// ============================================================
test.describe('API – Authentication @api', () => {

    test('logout revokes only the current token', async ({ api }) => {
        const { email, password } = testData.validUser;
        const login = await api.withoutToken().post('/auth/merchant/login', { email, password }, { label: 'POST login (second token)' });
        expect(login.status()).toBe(200);
        const second = new SallamatApi(api.ctx, (await json(login)).data.token);

        const out = await second.post('/auth/merchant/logout', undefined, { label: 'POST logout' });
        expect(out.status()).toBe(200);
        expect((await json(out)).msg).toMatch(/تسجيل الخروج/);

        expect((await second.get('/auth/merchant/show', { label: 'GET show (revoked token)' })).status(),
            'Revoked token still works').toBe(401);
        expect((await api.get('/auth/merchant/show', { label: 'GET show (main token)' })).status(),
            'Logout revoked the other session too').toBe(200);
    });
});
