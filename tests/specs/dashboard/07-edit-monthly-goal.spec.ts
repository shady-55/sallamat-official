import { test, expect } from '../../fixtures/dashboard.fixture';

// ============================================================
//  الرئيسية – تعديل الهدف الشهري
//  Flow: تعديل ➜ هدف جديد ➜ حفظ ➜ "الهدف: X" ➜ ريفريش ➜ لسه X
//  ⚠️ بيغيّر إعدادات الأكونت فعلًا ➜ وفي الآخر بيرجّع الهدف الأصلي (حتى لو التيست فشل)
// ============================================================
test.describe('Dashboard – Edit monthly goal', () => {

    test('edit monthly goal and keep it after reload', async ({ dashboard }) => {
        const original = dashboard.data.summary.target_percentage.target;
        const newGoal = original === 4321 ? 4322 : 4321;

        try {
            const res = await dashboard.setMonthlyGoal(newGoal);
            expect(res.status(), 'save goal request failed').toBeLessThan(300);
            await expect(dashboard.goalTargetText).toHaveText(`الهدف: ${newGoal}`);

            const after = await dashboard.open();
            expect(after.summary.target_percentage.target).toBe(newGoal);
            await expect(dashboard.goalTargetText).toHaveText(`الهدف: ${newGoal}`);
        } finally {
            await dashboard.setMonthlyGoal(original);
            await expect(dashboard.goalTargetText).toHaveText(`الهدف: ${original}`);
            console.log(`↩️ Monthly goal restored to ${original}`);
        }
    });
});
