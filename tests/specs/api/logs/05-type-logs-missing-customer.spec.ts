import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – سجل تغيير النوع: عميل مش موجود / بتاع تاجر تاني
//  مفيش داتا بتطلع (ليستة فاضية) – مفيش تسريب لسجلات تجار تانيين
// ============================================================
test.describe('API – Logs @api', () => {

    for (const id of [1, 999999999]) {
        test(`type logs of customer ${id} (not ours) are empty`, async ({ api }) => {
            const res = await api.get(`/logs/types/${id}`);
            expect([200, 404]).toContain(res.status());
            if (res.status() === 200) expect((await json(res)).data).toEqual([]);
        });
    }
});
