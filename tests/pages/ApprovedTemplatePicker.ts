import { expect, type Locator, type Page } from '@playwright/test';

/**
 * خطوة اختيار القالب (في الحملات اليدوية والتلقائية – نفس الكارت ونفس الترقيم):
 * بيلف على صفحات القوالب (1 2 3 ...) ويجمع القوالب اللي حالتها "معتمد" بس،
 * ويختار واحد منهم عشوائي ويقف على الصفحة بتاعته عشان الاختيار يتعمل بعدها بالاسم.
 */
export class ApprovedTemplatePicker {
    static readonly APPROVED_STATUS = 'معتمد';

    readonly cards: Locator;

    constructor(private readonly page: Page) {
        // كارت القالب: أقرب أب لزر "معاينة القالب" فيه h3
        this.cards = page.locator(
            "xpath=//button[contains(normalize-space(.),'معاينة القالب')]/ancestor::*[.//h3][1]"
        );
    }

    /** زر رقم صفحة في ترقيم القوالب (exact – عشان ميطابقش أرقام الـ stepper زي "1 الإعداد") */
    private pageButton(n: number): Locator {
        return this.page.getByRole('button', { name: new RegExp(`^\\s*${n}\\s*$`) });
    }

    /** أسماء القوالب المعتمدة في الصفحة الحالية */
    private async approvedOnCurrentPage(): Promise<string[]> {
        const approved = this.cards.filter({
            has: this.page.locator('[data-slot="status-badge"]', {
                hasText: new RegExp(`^\\s*${ApprovedTemplatePicker.APPROVED_STATUS}\\s*$`),
            }),
        });
        return (await approved.locator('h3').allInnerTexts()).map((t) => t.replace(/\s+/g, ' ').trim()).filter(Boolean);
    }

    private async firstCardName(): Promise<string> {
        return ((await this.cards.first().locator('h3').innerText().catch(() => '')) || '').trim();
    }

    /** يروح لصفحة رقم n – بيرجّع false لو زر الصفحة مش موجود */
    private async goToPage(n: number): Promise<boolean> {
        const btn = this.pageButton(n).first();
        if (!(await btn.isVisible().catch(() => false))) return false;

        const before = await this.firstCardName();
        await btn.click();
        // استنى الكروت تتغير (الصفحة الجديدة اترسمت) – مش بنستنى الـ API لأن الصفحة اللي بعدها
        // بتتحمل مسبقًا (prefetch) فالضغط ممكن ميبعتش request أصلًا
        await expect
            .poll(() => this.firstCardName(), { timeout: 10000 })
            .not.toBe(before)
            .catch(() => {});
        return true;
    }

    /**
     * يلف على كل صفحات القوالب، ويختار قالب معتمد عشوائي، ويقف على صفحته.
     * بيرجّع اسم القالب (الاختيار نفسه بيتعمل بعدها بـ selectTemplate(name)).
     */
    async pickRandomApproved(): Promise<string> {
        await expect(this.cards.first(), 'No templates found in the templates step').toBeVisible({ timeout: 20000 });

        const found: { page: number; name: string }[] = [];
        let current = 1;
        for (let p = 1; ; p++) {
            if (p > 1) {
                if (!(await this.goToPage(p))) break;
                current = p;
            }
            for (const name of await this.approvedOnCurrentPage()) found.push({ page: p, name });
            if (p >= 50) break; // أمان
        }

        if (found.length === 0) {
            throw new Error(
                `No template with status "${ApprovedTemplatePicker.APPROVED_STATUS}" was found in the templates step (checked ${current} page(s)).`
            );
        }

        const pick = found[Math.floor(Math.random() * found.length)];
        console.log(
            `🎲 Random approved template ${found.indexOf(pick) + 1}/${found.length}: ${pick.name} (page ${pick.page})`
        );

        await this.navigateTo(pick.page, current);
        return pick.name;
    }

    /** أرقام الصفحات الظاهرة في الترقيم دلوقتي (الترقيم بيعرض الأرقام القريبة بس + ...) */
    private async visiblePageNumbers(): Promise<number[]> {
        const texts = await this.page.getByRole('button', { name: /^\s*\d+\s*$/ }).allInnerTexts();
        return texts.map((t) => Number(t.trim())).filter((n) => Number.isInteger(n) && n > 0);
    }

    /** يرجع لصفحة target خطوة بخطوة: كل مرة يضغط أقرب رقم ظاهر ليها */
    private async navigateTo(target: number, current: number) {
        for (let guard = 0; current !== target && guard < 50; guard++) {
            const visible = await this.visiblePageNumbers();
            const candidates = visible.filter((n) => n !== current);
            expect(candidates.length, `Could not go back to templates page ${target}`).toBeGreaterThan(0);
            const next = candidates.reduce((a, b) => (Math.abs(b - target) < Math.abs(a - target) ? b : a));
            expect(await this.goToPage(next), `Could not go back to templates page ${target}`).toBe(true);
            current = next;
        }
    }
}
