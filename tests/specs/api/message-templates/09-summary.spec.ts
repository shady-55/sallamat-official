import { test, expect, json, listTemplates } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: GET /message-templates/summary
//  عدد كل حالة = عدد القوالب بالحالة دي في الليست، والإجمالي = مجموعهم
// ============================================================
test.describe('API – Message templates @api', () => {

    test('summary counts match the templates list', async ({ api }) => {
        const res = await api.get('/message-templates/summary', { params: { channel: 'whatsapp_official' }, label: 'GET summary' });
        expect(res.status()).toBe(200);
        const s = (await json(res)).data;
        console.table(s);

        expect(s.all, 'all ≠ sum of the statuses').toBe(s.approved + s.pending + s.rejected + s.paused + s.disabled);

        const rows = await listTemplates(api);
        const count = (meta: string) => rows.filter((t) => t.meta_status === meta).length;
        expect(s.all, 'all ≠ templates in the list').toBe(rows.length);
        expect(s.approved).toBe(count('APPROVED'));
        expect(s.pending).toBe(count('PENDING'));
        expect(s.rejected).toBe(count('REJECTED'));
    });
});
