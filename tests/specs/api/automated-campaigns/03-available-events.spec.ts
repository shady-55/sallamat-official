import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – الحملات التلقائية: GET /automated-campaigns-events
//  الأحداث المتاحة لحملة جديدة لازم تكون من ضمن كل الأحداث
// ============================================================
test.describe('API – Automated campaigns @api', () => {

    test('available events are a subset of all events', async ({ api }) => {
        const all: string[] = (await json(await api.get('/automated-campaigns/events', { label: 'GET all events' }))).data.map((e: { name: string }) => e.name);
        const res = await api.get('/automated-campaigns-events', { label: 'GET available events' });
        expect(res.status()).toBe(200);
        const available: Array<{ name: string }> = (await json(res)).data;

        for (const e of available) expect(all, `Unknown event ${e.name}`).toContain(e.name);
    });
});
