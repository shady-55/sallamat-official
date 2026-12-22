import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – تفاصيل الباقة: GET /auth/merchant/profile-details
//  نفس الباقة اللي في /show، والاستهلاك مش سالب، وتاريخ النهاية بعد البداية
// ============================================================
test.describe('API – Authentication @api', () => {

    test('profile details match the merchant plan', async ({ api }) => {
        const show = (await json(await api.get('/auth/merchant/show'))).data;
        const res = await api.get('/auth/merchant/profile-details');
        expect(res.status()).toBe(200);
        const plan = (await json(res)).data;

        expect(plan.id).toBe(show.plan.id);
        expect(plan.name).toBe(show.plan.name);
        expect(plan.user?.id).toBe(show.id);
        for (const k of ['message_used', 'contact_used', 'auto_message_used']) {
            expect(Number(plan[k]), `${k} is negative`).toBeGreaterThanOrEqual(0);
        }
        expect(new Date(plan.end_date).getTime()).toBeGreaterThan(new Date(plan.start_date.replace(' ', 'T')).getTime());
    });
});
