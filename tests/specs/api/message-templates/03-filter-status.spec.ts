import { test, expect, json, listTemplates } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: GET /message-templates?filter[status]=…
//  فلتر الحالة بيرجّع الحالة دي بس (approved ➜ APPROVED, rejected ➜ REJECTED)
// ============================================================
test.describe('API – Message templates @api', () => {

    for (const [status, meta] of [['approved', 'APPROVED'], ['rejected', 'REJECTED']]) {
        test(`filter templates by status ${status}`, async ({ api }) => {
            const rows = await listTemplates(api, { 'filter[status]': status });
            expect(rows.length, `No ${status} templates returned`).toBeGreaterThan(0);
            for (const t of rows) expect(t.meta_status, `Template ${t.id} "${t.name}"`).toBe(meta);
        });
    }
});
