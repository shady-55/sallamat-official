import { test, expect } from '../../fixtures/dashboard.fixture';

// ============================================================
//  الرئيسية – الهدف الشهري = الحد الأقصى بالظبط (999,999,999)
//  بيتحفظ ➜ "الهدف: 999999999" ➜ ريفريش ➜ لسه محفوظ
//  ⚠️ بيغيّر الهدف فعلًا ➜ وفي الآخر بيرجّع الهدف الأصلي (حتى لو التيست فشل)
// ============================================================
const MAX = 999_999_999;

test.describe('Dashboard – Monthly goal maximum value', () => {

    test('monthly goal accepts the maximum value 999,999,999', async ({ dashboard }) => {
        const original = dashboard.data.summary.target_percentage.target;

        try {
            const res = await dashboard.setMonthlyGoal(MAX);
            expect(res.status()).toBeLessThan(300);

            const after = await dashboard.open();
            expect(after.summary.target_percentage.target).toBe(MAX);
            await expect(dashboard.goalTargetText).toHaveText(`الهدف: ${MAX}`);
        } finally {
            await dashboard.setMonthlyGoal(original);
            await expect(dashboard.goalTargetText).toHaveText(`الهدف: ${original}`);
            console.log(`↩️ Monthly goal restored to ${original}`);
        }
    });
});
