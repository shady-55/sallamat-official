import { test, expect, json } from '../../../fixtures/api.fixture';
import { SallamatApi } from '../../../utils/apiClient';
import testData from '../../../testdata/testdata.json';

// ============================================================
//  API – تسجيل الدخول: POST /auth/merchant/login
//  بيانات صح ➜ token + بيانات التاجر (والـ token ده بيتعمله logout في الآخر عشان ميتراكمش)
//  ⚠️ login حقيقي ➜ الـ demo بيرفض logins كتير ورا بعض، متشغلهوش في loop
// ============================================================
test.describe('API – Authentication @api', () => {

    test('login with valid credentials returns a token', async ({ api }) => {
        const { email, password } = testData.validUser;
        const res = await api.withoutToken().post('/auth/merchant/login', { email, password }, { label: 'POST login' });
        expect(res.status()).toBe(200);
        const data = (await json(res)).data;
        expect(data?.token, 'No token in the login response').toBeTruthy();
        expect(data.user?.email).toBe(email);

        // الـ token الجديد شغال
        const fresh = new SallamatApi(api.ctx, data.token);
        expect((await fresh.get('/auth/merchant/show', { label: 'GET show (new token)' })).status()).toBe(200);
        expect((await fresh.post('/auth/merchant/logout', undefined, { label: 'POST logout (new token)' })).status()).toBe(200);
    });
});
