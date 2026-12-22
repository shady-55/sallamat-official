import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – تعديل البروفايل: رسالة النجاح
//  الرسالة لازم تكون عن تحديث البيانات
//  🐞 بترجع "تم تحديث حالة الحماية بنجاح." (رسالة الحماية) – Failed لحد ما يتصلح
// ============================================================
test.describe('API – Authentication @api @bug', () => {
    // بج معروف ➜ المفروض يقع، فمفيش retry (الإعادة بتضيّع وقت ولوجين على الأكونت)
    test.describe.configure({ retries: 0 });

    test('update profile returns a profile success message', async ({ api }) => {
        test.info().annotations.push({ type: 'bug', description: 'POST /auth/merchant/update returns the protection-status message "تم تحديث حالة الحماية بنجاح."' });

        const category = (await json(await api.get('/auth/merchant/show'))).data.category;
        const res = await api.post('/auth/merchant/update', { category }, { label: 'POST update (same value)' });
        expect(res.status()).toBe(200);
        expect((await json(res)).msg, 'Wrong success message').not.toMatch(/حالة الحماية/);
    });
});
