import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: DELETE /delete-message-templates-list (من غير ids)
//  ids مطلوبة ➜ 422
// ============================================================
test.describe('API – Message templates @api', () => {

    test('bulk delete without ids is rejected with 422', async ({ api }) => {
        const res = await api.delete('/delete-message-templates-list', { ids: [] }, { label: 'DELETE templates list (no ids)' });
        expect(res.status()).toBe(422);
    });
});
