import { test, expect } from '../../fixtures/dashboard.fixture';

// ============================================================
//  الرئيسية – الهدف الشهري بقيم غلط
//  صفر / سالب / فاضي / كسر ➜ "الهدف الشهري يجب أن يكون رقم صحيح أكبر من صفر"
//  ➜ مفيش طلب حفظ بيتبعت والهدف مش بيتغيّر
// ============================================================
const ERROR = 'الهدف الشهري يجب أن يكون رقم صحيح أكبر من صفر';

test.describe('Dashboard – Monthly goal validation', () => {

    for (const [name, value] of [['zero', '0'], ['negative', '-5'], ['empty', ''], ['decimal', '1.5']]) {
        test(`monthly goal rejects ${name} value "${value}"`, async ({ dashboard }) => {
            const original = dashboard.data.summary.target_percentage.target;

            const res = await dashboard.trySetMonthlyGoal(value);
            expect(res, 'save request should not be sent').toBeNull();
            await expect(dashboard.goalDialog).toContainText(ERROR);
            await expect(dashboard.goalDialog).toBeVisible();

            await dashboard.closeGoalDialog();
            await expect(dashboard.goalTargetText).toHaveText(`الهدف: ${original}`);
        });
    }
});
