import { test, expect } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات اليدوية: DELETE /campaign/{id} لحملة مش موجودة ➜ المفروض 404
//  🐞 بيرجّع 500 {"key":"fail","msg":"لا يمكن حذف هذه الحملة."}
//     (الحملات التلقائية والتصنيفات بيرجّعوا 404 صح في نفس الحالة)
// ============================================================
test.describe('API – Campaigns @api @bug', () => {
    // بج معروف ➜ المفروض يقع، فمفيش retry (الإعادة بتضيّع وقت ولوجين على الأكونت)
    test.describe.configure({ retries: 0 });

    test('delete a missing campaign returns 404', async ({ api }) => {
        test.info().annotations.push({ type: 'bug', description: 'DELETE /campaign/{id} for a missing campaign returns 500 "لا يمكن حذف هذه الحملة." instead of 404' });

        const res = await api.delete('/campaign/999999999', undefined, { label: 'DELETE missing campaign' });
        expect(res.status(), 'Missing campaign should be 404, not a server error').toBe(404);
    });
});
