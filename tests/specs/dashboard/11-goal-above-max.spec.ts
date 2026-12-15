import { test, expect } from '../../fixtures/dashboard.fixture';

// ============================================================
//  الرئيسية – الهدف الشهري أكبر من الحد الأقصى (999,999,999)
//  1,000,000,000 ➜ الـ API بيرفض (422 "يجب ألا يتجاوز الهدف المالي 999999999.")
//  ➜ رسالة "فشل في تحديث الهدف الشهري" والهدف مش بيتغيّر
//  (الـ frontend مش بيعرض سبب الرفض – مسجّل كسؤال في bug-reports/dashboard)
// ============================================================
test.describe('Dashboard – Monthly goal above maximum', () => {

    test('monthly goal above 999,999,999 is rejected', async ({ dashboard, page }) => {
        const original = dashboard.data.summary.target_percentage.target;

        const res = await dashboard.trySetMonthlyGoal('1000000000');
        expect(res, 'save request was not sent').not.toBeNull();
        expect(res!.status()).toBe(422);
        expect((await res!.json()).msg).toContain('999999999');
        await expect(page.getByText('فشل في تحديث الهدف الشهري').first()).toBeVisible();

        await dashboard.closeGoalDialog();
        const after = await dashboard.open();
        expect(after.summary.target_percentage.target).toBe(original);
        await expect(dashboard.goalTargetText).toHaveText(`الهدف: ${original}`);
    });
});
