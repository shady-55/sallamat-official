import { test, expect, getUnsubscribe } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إلغاء الاشتراك: GET /unsubscribe-settings
//  إعدادات التاجر: is_active boolean، والكلمة المفتاحية (لو موجودة) من القيم المسموحة
// ============================================================
test.describe('API – Unsubscribe settings @api', () => {

    test('get unsubscribe settings', async ({ api }) => {
        const s = await getUnsubscribe(api);
        test.skip(!s.id, 'Unsubscribe settings not configured on this account');
        expect(typeof s.is_active).toBe('boolean');
        if (s.keywords_unsubscribe) {
            expect(['إلغاء الاشتراك', 'إيقاف الرسائل', 'Stop', 'Unsubscribe']).toContain(s.keywords_unsubscribe);
            expect(s.unsubscribe_text).toContain(s.keywords_unsubscribe);
        }
    });
});
