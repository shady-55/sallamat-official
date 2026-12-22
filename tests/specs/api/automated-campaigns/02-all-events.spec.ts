import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات التلقائية: GET /automated-campaigns/events
//  كل أحداث الأتمتة (للفلاتر) – كود + اسم عربي
// ============================================================
test.describe('API – Automated campaigns @api', () => {

    test('all automation events have a code and an Arabic name', async ({ api }) => {
        const res = await api.get('/automated-campaigns/events', { label: 'GET all events' });
        expect(res.status()).toBe(200);
        const events: Array<{ name: string; name_ar: string }> = (await json(res)).data;

        expect(events.map((e) => e.name)).toEqual(expect.arrayContaining(['customer.created', 'abandoned.cart', 'order.created']));
        for (const e of events) expect(e.name_ar, `Event ${e.name} has no Arabic name`).toBeTruthy();
    });
});
