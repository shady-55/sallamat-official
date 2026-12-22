import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: GET /message-templates
//  الليست بترجع paginated وكل قالب فيه id و name و content و status
// ============================================================
test.describe('API – Message templates @api', () => {

    test('list templates returns a paginated list', { tag: '@smoke' }, async ({ api }) => {
        const res = await api.get('/message-templates', { params: { paginate: 5, page: 1 } });
        expect(res.status()).toBe(200);

        const { data } = await json(res);
        expect(data.data.length).toBeLessThanOrEqual(5);
        expect(data.pagination.per_page).toBe(5);
        expect(data.pagination.current_page).toBe(1);

        for (const t of data.data) {
            expect(typeof t.id).toBe('number');
            expect(t.name, `Template ${t.id} has no name`).toBeTruthy();
            expect(t.content, `Template ${t.id} has no content`).toBeTruthy();
            expect(t.status, `Template ${t.id} has no status`).toBeTruthy();
        }
    });
});
