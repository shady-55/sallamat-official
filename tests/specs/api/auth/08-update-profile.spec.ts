import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – تعديل البروفايل: POST /auth/merchant/update
//  بنغيّر "مجال المتجر" (category) ونتأكد إنه اتحفظ، وبعدين بيرجع زي ما كان
// ============================================================
test.describe('API – Authentication @api', () => {

    test('update profile saves the new value', async ({ api }) => {
        const original = (await json(await api.get('/auth/merchant/show', { label: 'GET show (before)' }))).data.category;
        const value = `Auto API category ${Date.now()}`;
        try {
            const res = await api.post('/auth/merchant/update', { category: value }, { label: 'POST update profile' });
            expect(res.status()).toBe(200);
            expect((await json(res)).data.category).toBe(value);
            expect((await json(await api.get('/auth/merchant/show', { label: 'GET show (after)' }))).data.category).toBe(value);
        } finally {
            const back = await api.post('/auth/merchant/update', { category: original }, { label: 'POST restore profile' });
            expect(back.status(), 'Couldn\'t restore the category').toBe(200);
        }
    });
});
