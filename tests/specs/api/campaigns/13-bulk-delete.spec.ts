import { test, expect, createDraftCampaign } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات اليدوية: DELETE /delete-campaigns-list
//  مسح مسودتين مرة واحدة ➜ الاتنين بيرجّعوا 404
// ============================================================
test.describe('API – Campaigns @api', () => {

    test('bulk delete campaigns', async ({ api }) => {
        const first = await createDraftCampaign(api);
        const second = await createDraftCampaign(api);

        const res = await api.delete('/delete-campaigns-list', { ids: [first.id, second.id] }, { label: 'DELETE campaigns list' });
        expect(res.status()).toBe(200);

        for (const c of [first, second]) {
            const after = await api.get(`/campaign/${c.id}`, { label: `GET deleted campaign ${c.id}` });
            expect(after.status(), `Campaign ${c.id} still exists`).toBe(404);
        }
    });
});
