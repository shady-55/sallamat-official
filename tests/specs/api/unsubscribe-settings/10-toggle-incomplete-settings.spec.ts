import { test, expect, getUnsubscribe, restoreUnsubscribe } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إلغاء الاشتراك: التوجل على إعدادات ناقصة
//  الحفظ المفعّل بيطلب كلمة مفتاحية + رسالة تأكيد (03/05/09) ➜ التوجل لازم يرفض
//  التفعيل لو الإعدادات من غيرهم، وإلا النص بيتضاف للحملات ومفيش رسالة تأكيد للعميل
//  🐞 التوجل بيفعّل عادي (200) مع keywords_unsubscribe و confirmation_message = null – Failed لحد ما يتصلح
// ============================================================
test.describe('API – Unsubscribe settings @api @bug', () => {
    // بج معروف ➜ المفروض يقع، فمفيش retry (الإعادة بتضيّع وقت ولوجين على الأكونت)
    test.describe.configure({ retries: 0 });

    test('toggle does not activate incomplete settings', async ({ api }) => {
        test.info().annotations.push({ type: 'bug', description: 'PUT /unsubscribe-settings/toggle activates settings with no keyword and no confirmation message (POST rejects the same data with 422)' });

        const original = await getUnsubscribe(api, 'GET settings (before)');
        try {
            // إعدادات مقفولة: النص فيه Stop بس من غير كلمة مفتاحية مختارة ولا رسالة تأكيد
            const saved = await api.post('/unsubscribe-settings',
                { is_active: false, unsubscribe_text: 'Auto API: send Stop now', keywords_unsubscribe: null, confirmation_message: null },
                { label: 'POST incomplete settings (inactive)' });
            expect(saved.status()).toBe(200);

            const res = await api.put('/unsubscribe-settings/toggle', undefined, { label: 'PUT toggle (incomplete)' });
            const active = (await getUnsubscribe(api, 'GET settings (after toggle)')).is_active;
            expect(active, `Incomplete settings were activated (toggle returned ${res.status()})`).toBe(false);
        } finally {
            await restoreUnsubscribe(api, original);
        }
    });
});
