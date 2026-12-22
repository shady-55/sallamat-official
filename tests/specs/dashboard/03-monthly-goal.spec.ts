import { test, expect } from '../../fixtures/dashboard.fixture';

// ============================================================
//  الرئيسية – الهدف الشهري (عرض بس)
//  القيمة المنجزة + الهدف + النسبة ➜ نفس summary.target_percentage
// ============================================================
test.describe('Dashboard – Monthly goal', () => {

    test('monthly goal shows achieved value, target and percentage', async ({ dashboard }) => {
        const t = dashboard.data.summary.target_percentage;
        console.table(t);

        await expect(dashboard.goalAchievedText).toHaveText(`القيمة المُنجزة: ${t.achieved}`);
        await expect(dashboard.goalTargetText).toHaveText(`الهدف: ${t.target}`);
        await expect(dashboard.goalSection).toContainText(t.achieved_percentage);
        await expect(dashboard.goalEditButton).toBeEnabled();

        // النسبة محسوبة صح = المنجز / الهدف
        if (t.target > 0) {
            const expected = Math.round((t.achieved / t.target) * 100);
            expect(Number(t.achieved_percentage.replace('%', ''))).toBeCloseTo(expected, 0);
        }
    });
});
