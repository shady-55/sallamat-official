import { test, expect } from '../../../fixtures/api.fixture';

// ============================================================
//  API – أمان: رسائل الأخطاء
//  الـ error response لازم ميبانش فيه stack trace ولا مسارات السيرفر
//  (بنستخدم PUT على route بيقبل POST بس ➜ 405 من غير ما يغيّر حاجة)
//  🐞 بيرجّع exception + file (/var/www/...) + trace كامل ➜ APP_DEBUG شغال – Failed لحد ما يتصلح
// ============================================================
test.describe('API – Authentication @api @bug', () => {
    // بج معروف ➜ المفروض يقع، فمفيش retry (الإعادة بتضيّع وقت ولوجين على الأكونت)
    test.describe.configure({ retries: 0 });

    test('error responses do not leak a stack trace', async ({ api }) => {
        test.info().annotations.push({ type: 'bug', description: 'Error responses (405/429) include exception, server file paths and the full stack trace (debug mode on)' });

        const res = await api.put('/auth/merchant/protected-status', undefined, { label: 'PUT protected-status (wrong method)' });
        expect(res.status()).toBe(405);
        const text = await res.text();
        expect(text, 'Response leaks the stack trace').not.toContain('"trace"');
        expect(text, 'Response leaks server file paths').not.toMatch(/\/var\/www\//);
    });
});
