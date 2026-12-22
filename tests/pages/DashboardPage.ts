import { expect, type Locator, type Page, type Response } from '@playwright/test';
import { BasePage } from './BasePage';
import { BASE_URL } from '../utils/env';

//============= شكل الداتا اللي راجعة من /api/statistics/* =============
export type StatisticsSummary = {
    customers_total: number;
    cart_amount: string;
    purchase_orders_amount: string;
    purchase_orders_count: number;
    visitor_count: number;
    conversion_rate: {
        cart_count: number;
        purchase_orders_count: number;
        converted_carts_percentage: string;
        abandoned_carts_percentage: string;
        abandoned_carts_count: number;
    };
    target_percentage: {
        achieved: number;
        target: number;
        achieved_percentage: string;
        target_percentage: string;
    };
};

export type TopCustomer = {
    customer_name: string;
    customer_phone: string;
    latest_order_date: string;
    purchased_count: number;
    total: string;
};

export type AbandonedCart = {
    customer_name: string;
    customer_phone: string;
    date_event_received: string;
    days: string;
    hours: string;
    minutes: string;
    total: number | string;
};

export type DashboardData = {
    summary: StatisticsSummary;
    orders: TopCustomer[];
    carts: AbandonedCart[];
};

/** عناوين الكروت اللي فوق ➜ القيمة المفروض تيجي من أنهي حقل في summary */
export const SUMMARY_CARDS = {
    contacts: 'إجمالي جهات الاتصال',
    activeCarts: 'السلات المتروكة النشطة',
    cartsValue: 'قيمة السلات المتروكة',
    conversions: 'التحويلات الناجحة',
    visitors: 'إجمالي عدد الزوار',
} as const;

/** الـ charts اللي عليها فلتر تاريخ ➜ الـ API اللي كل واحد بيكلمه */
export const CHARTS = {
    abandonedCarts: { title: 'السلات المتروكة', api: '/api/statistics/charts-cart-revenue' },
    revenue: { title: 'العائد من السلات المتروكة', api: '/api/statistics/charts-cart' },
} as const;
export type ChartKey = keyof typeof CHARTS;

const STATS = (name: string) => new RegExp(`/api/statistics/${name}(\\?|$)`);

/**
 * الصفحة الرئيسية (Dashboard) – /home
 * كروت الإحصائيات + معدل التحويل + الهدف الشهري + 2 charts + جدولين (أعلى العملاء / أعلى السلال المتروكة)
 */
export class DashboardPage extends BasePage {
    //============= variables =============
    readonly url = `${BASE_URL}/home`;
    /** آخر داتا رجعت من الـ APIs وقت فتح الصفحة (open) */
    data!: DashboardData;

    //============= locators ==============
    readonly goalEditButton: Locator;
    readonly goalDialog: Locator;
    readonly goalInput: Locator;
    readonly goalSaveButton: Locator;
    readonly goalAchievedText: Locator;
    readonly goalTargetText: Locator;
    readonly goalSection: Locator;
    readonly topCustomersRows: Locator;
    readonly topCartsRows: Locator;

    //============= constructor ===========
    constructor(page: Page) {
        super(page);
        this.goalAchievedText = page.getByText(/^القيمة المُنجزة:/);
        this.goalTargetText = page.getByText(/^الهدف: /);
        // كارت الهدف كله (العنوان + الأرقام + الدايرة)
        this.goalSection = page.locator('div')
            .filter({ has: page.getByText('الهدف الشهري', { exact: true }) })
            .filter({ has: this.goalTargetText })
            .last();
        this.goalEditButton = this.goalSection.getByRole('button', { name: 'تعديل' });
        this.goalDialog = page.getByRole('dialog', { name: 'تعديل' });
        this.goalInput = this.goalDialog.locator('#goal-input');
        this.goalSaveButton = this.goalDialog.getByRole('button', { name: 'تعديل' });
        this.topCustomersRows = this.sectionOf('أعلى 5 عملاء شراء!').locator('tbody tr');
        this.topCartsRows = this.sectionOf('أعلى 5 سلال متروكة').locator('tbody tr');
    }

    /** أصغر div فيه العنوان ده + جدول أو زرار (الكارت / السكشن بتاعه) */
    private sectionOf(title: string, inner: string = 'table, button'): Locator {
        return this.page
            .locator('div')
            .filter({ has: this.page.getByText(title, { exact: true }) })
            .filter({ has: this.page.locator(inner) })
            .last();
    }

    //============= actions ===============
    /** يفتح الصفحة ويرجّع الداتا اللي الصفحة جابتها من الـ APIs */
    async open(): Promise<DashboardData> {
        const json = (name: string) =>
            this.page.waitForResponse((r) => STATS(name).test(r.url()) && r.request().method() === 'GET')
                .then(async (r) => {
                    expect(r.status(), `/api/statistics/${name}`).toBe(200);
                    return (await r.json()).data;
                });
        const [summary, orders, carts] = await Promise.all([
            json('summary'),
            json('orders'),
            json('cart'),
            this.page.goto(this.url, { waitUntil: 'domcontentloaded' }),
        ]);
        this.data = { summary, orders, carts };
        await expect(this.cardValue(SUMMARY_CARDS.contacts)).toBeVisible({ timeout: 20000 });
        return this.data;
    }

    /** يفلتر chart بنطاق تاريخ (YYYY-MM-DD) ويرجّع الـ response */
    async filterChart(chart: ChartKey, from: string, to: string, monthsBack = 0): Promise<Response> {
        const { title, api } = CHARTS[chart];
        await this.sectionOf(title, 'button').getByRole('button').last().click();
        const popover = this.page.locator('[data-radix-popper-content-wrapper] [role=dialog]');
        await expect(popover).toBeVisible();
        for (let i = 0; i < monthsBack; i++) {
            await popover.getByRole('button', { name: 'اذهب إلى الشهر السابق' }).click();
        }
        await this.calendarDay(popover, from).click();
        await this.calendarDay(popover, to).click();

        const response = this.page.waitForResponse((r) => {
            const url = decodeURIComponent(r.url());
            return url.includes(api) && url.includes(`filter[date][from]=${from}`) && url.includes(`filter[date][to]=${to}`);
        });
        await popover.getByRole('button', { name: 'تطبيق' }).click();
        const res = await response;
        await expect(popover).toBeHidden();
        console.log(`📅 ${title}: ${from} ➜ ${to} [${res.status()}]`);
        return res;
    }

    /** الكاليندر بيكتب اليوم في data-day بشكل M/D/YYYY (والـ td بأرقام عربي) */
    private calendarDay(popover: Locator, iso: string): Locator {
        const [y, m, d] = iso.split('-').map(Number);
        return popover.locator(`button[data-day='${m}/${d}/${y}']:visible`).first();
    }

    /** يغيّر الهدف الشهري ويستنى طلب الحفظ */
    async setMonthlyGoal(value: number): Promise<Response> {
        await this.goalEditButton.click();
        await expect(this.goalDialog).toBeVisible();
        await this.goalInput.fill(String(value));
        const saved = this.page.waitForResponse((r) => /\/api\//.test(r.url()) && r.request().method() !== 'GET');
        await this.goalSaveButton.click();
        const res = await saved;
        console.log(`🎯 Monthly goal ➜ ${value}: ${res.request().method()} ${res.url()} [${res.status()}]`);
        await expect(this.goalDialog).toBeHidden();
        return res;
    }

    /**
     * يكتب قيمة في الهدف ويضغط حفظ من غير ما يفترض إنها هتنجح.
     * بيرجّع طلب الحفظ لو اتبعت (أو null لو الـ frontend رفض القيمة قبل ما يبعت)،
     * وبيسيب الـ dialog مفتوح لو لسه مفتوح (closeGoalDialog بتقفله).
     */
    async trySetMonthlyGoal(value: string): Promise<Response | null> {
        await this.goalEditButton.click();
        await expect(this.goalDialog).toBeVisible();
        await this.goalInput.fill(value);
        const saved = this.page
            .waitForResponse((r) => /\/api\/auth\/merchant\/update/.test(r.url()), { timeout: 5000 })
            .catch(() => null);
        await this.goalSaveButton.click();
        const res = await saved;
        console.log(`🎯 Monthly goal "${value}" ➜ ${res ? `${res.request().method()} [${res.status()}]` : 'no request sent'}`);
        return res;
    }

    async closeGoalDialog() {
        if (await this.goalDialog.isVisible()) {
            await this.page.keyboard.press('Escape');
            await expect(this.goalDialog).toBeHidden();
        }
    }

    //============= readers ===============
    /** القيمة المكتوبة تحت عنوان الكارت */
    cardValue(title: string): Locator {
        return this.page.getByText(title, { exact: true }).locator('xpath=following-sibling::p[1]');
    }

    /** الرقم في معدل التحويل (تحت العنوان: رقم + وحدة) */
    conversionValue(title: string): Locator {
        return this.page.getByText(title, { exact: true }).locator('xpath=following-sibling::div[1]/p[1]');
    }

    /** خلايا كل صف في الجدول ➜ نص كل عمود */
    async readRows(rows: Locator): Promise<string[][]> {
        return rows.evaluateAll((trs) =>
            trs.map((tr) => [...tr.querySelectorAll('td')].map((td) => (td as HTMLElement).innerText.replace(/\s+/g, ' ').trim())));
    }

    /** أول رقم في النص (مثلًا "172 ر.س" ➜ 172 / "2 مرات" ➜ 2) */
    static number(text: string): number {
        const match = text.replace(/,/g, '').match(/-?\d+(\.\d+)?/);
        return match ? Number(match[0]) : NaN;
    }
}
