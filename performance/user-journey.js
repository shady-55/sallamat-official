// رحلة مستخدم كاملة في المتصفح: المستخدم بياخد قد إيه عشان يلف على الموقع كله
//   node user-journey.js [عدد اللفات، الافتراضي 1] [ثواني بين اللفات، الافتراضي 90]
// ➜ performance/results/user-journey-<وقت>.html
// كل الخطوات قراءة بس (فتح صفحات وبحث وتابات). مفيش إنشاء ولا إرسال، ومفيش المحفظة.
// كل لفة بتبدأ بلوجين جديد. المنصة بترفض اللوجين المتكرر، عشان كده فيه انتظار بين اللفات.
const fs = require('fs');
const path = require('path');
const { chromium } = require('@playwright/test');

const WEB = (process.env.CAPTURE_WEB || 'https://demo.sallamaat.com').replace(/\/+$/, '');
const CSV = process.env.CAPTURE_CSV || path.join(__dirname, 'users.csv');
const OUT_DIR = process.env.SPEED_OUT || path.join(__dirname, 'results');
const RUNS = Math.min(Math.max(Number(process.argv[2]) || 1, 1), 5);
const GAP = Math.max(Number(process.argv[3] ?? 90), 30);
const HEADED = process.env.HEADED === '1';
const STEP_TIMEOUT = 60000;

const [, row] = fs.readFileSync(CSV, 'utf8').split(/\r?\n/);
if (!row) throw new Error('users.csv has no accounts');
const [email, password] = row.split(',').map((v) => v.trim().replace(/^"|"$/g, ''));

const api = (page, pattern) => {
    const response = page.waitForResponse((r) => pattern.test(r.url()) && r.request().method() === 'GET', { timeout: STEP_TIMEOUT });
    response.catch(() => {});   // لو الخطوة وقعت قبل ما نستناه ➜ ما يوقعش الـ script كله
    return response;
};

// فتح صفحة من القايمة الجانبية زي المستخدم (من غير reload). لو اللينك مش موجود ➜ نفتح الرابط مباشرةً
async function navigate(page, route) {
    const link = page.locator(`a[href="${route}"], a[href="${WEB}${route}"]`).first();
    if (await link.isVisible().catch(() => false)) {
        await link.click();
        await page.waitForURL((u) => u.pathname.startsWith(route), { timeout: STEP_TIMEOUT });
    } else {
        await page.goto(WEB + route, { waitUntil: 'domcontentloaded', timeout: STEP_TIMEOUT });
    }
}

// كل خطوة: الأكشن + اللي لازم يظهر عشان نعتبر الصفحة جاهزة للمستخدم (الداتا اتحملت والعنصر ظاهر)
const STEPS = [
    {
        name: 'فتح صفحة الدخول',
        run: async (page) => {
            await page.goto(`${WEB}/auth?step=login`, { waitUntil: 'domcontentloaded', timeout: STEP_TIMEOUT });
            await page.locator('#email-input').waitFor({ timeout: STEP_TIMEOUT });
        },
    },
    {
        name: 'تسجيل الدخول + الرئيسية',
        run: async (page) => {
            await page.locator('#email-input').fill(email);
            await page.locator('#password-password').fill(password);
            const stats = api(page, /\/api\/statistics\/summary/);
            await page.getByRole('button', { name: 'تسجيل الدخول' }).click();
            await page.waitForURL((u) => !u.pathname.startsWith('/auth'), { timeout: STEP_TIMEOUT }).catch(async () => {
                throw new Error('Login failed: wrong account in users.csv, or login throttling (wait 2 minutes)');
            });
            await stats;
        },
    },
    {
        name: 'العملاء',
        run: async (page) => {
            const list = api(page, /\/api\/customers\?/);
            await navigate(page, '/customers');
            await list;
            await page.locator("input[placeholder='ابحث باسم العميل أو رقم الهاتف']").waitFor({ timeout: STEP_TIMEOUT });
        },
    },
    {
        name: 'بحث عن عميل',
        run: async (page) => {
            const result = api(page, /\/api\/customers\?.*filter%5Bsearch%5D=Auto|\/api\/customers\?.*filter\[search\]=Auto/);
            await page.locator("input[placeholder='ابحث باسم العميل أو رقم الهاتف']").fill('Auto');
            await result;
        },
    },
    {
        name: 'تاب المجموعات',
        run: async (page) => {
            const list = api(page, /\/api\/customer-groups/);
            await page.getByText('المجموعات', { exact: true }).first().click();
            await list;
        },
    },
    {
        name: 'الحملات اليدوية',
        run: async (page) => {
            const list = api(page, /\/api\/campaign\?/);
            await navigate(page, '/manual-campaigns');
            await list;
            await page.locator("input[placeholder='البحث باسم الحملة...']").waitFor({ timeout: STEP_TIMEOUT });
        },
    },
    {
        name: 'الحملات التلقائية',
        run: async (page) => {
            const list = api(page, /\/api\/automated-campaigns\?/);
            await navigate(page, '/automated-campaigns');
            await list;
            await page.locator("input[placeholder='ابحث باسم الحملة ...']").waitFor({ timeout: STEP_TIMEOUT });
        },
    },
    {
        name: 'القوالب',
        run: async (page) => {
            const list = api(page, /\/api\/message-templates\?/);
            await page.getByRole('tab', { name: 'القوالب' }).click();
            await list;
            await page.locator("input[placeholder^='البحث باسم القالب']").waitFor({ timeout: STEP_TIMEOUT });
        },
    },
    {
        name: 'صندوق الإعلان',
        run: async (page) => {
            const list = api(page, /\/api\/ads/);
            await page.locator("//p[contains(text(),'صندوق الإعلان')]").first().click();
            await list;
            await page.locator("input[placeholder^='ابحث عن إعلان']").waitFor({ timeout: STEP_TIMEOUT });
        },
    },
    {
        name: 'واتساب ودجت',
        run: async (page) => {
            const data = api(page, /\/api\/whatsapp-widget/);
            await navigate(page, '/whatsapp-widget');
            await data;
        },
    },
    {
        name: 'الإعدادات',
        run: async (page) => {
            await navigate(page, '/settings');
            await page.getByRole('button', { name: 'تغيير كلمة السر' }).waitFor({ timeout: STEP_TIMEOUT });
        },
    },
];

async function oneCycle(browser) {
    // context جديد = مستخدم جديد من غير cache
    const context = await browser.newContext({ viewport: { width: 1366, height: 768 }, locale: 'ar-EG' });
    const page = await context.newPage();
    // بوب أب "ما هو الجديد في سلامات" بيقفل الصفحة أحيانًا ➜ نقفله أول ما يظهر
    await page.addLocatorHandler(page.getByRole('dialog', { name: 'ما هو الجديد في سلامات' }), async () => {
        await page.keyboard.press('Escape').catch(() => {});
    }).catch(() => {});
    let apiCalls = 0;
    page.on('requestfinished', (r) => { if (['xhr', 'fetch'].includes(r.resourceType())) apiCalls++; });

    const times = [];
    try {
        for (const step of STEPS) {
            const started = performance.now();
            await step.run(page);
            const ms = Math.round(performance.now() - started);
            times.push(ms);
            console.log(`  ${step.name.padEnd(26)} ${String(ms).padStart(6)} ms`);
        }
    } catch (e) {
        const file = path.join(OUT_DIR, `user-journey-failed-${Date.now()}.png`);
        await page.screenshot({ path: file }).catch(() => {});
        throw new Error(`Step "${STEPS[times.length].name}" failed: ${e.message.split('\n')[0]}\nScreenshot: ${file}`);
    } finally {
        await context.close();
    }
    return { times, total: times.reduce((a, b) => a + b, 0), apiCalls };
}

const median = (values) => {
    const sorted = [...values].sort((a, b) => a - b);
    return sorted[Math.floor(sorted.length / 2)];
};
const sec = (ms) => (ms / 1000).toFixed(1);

(async () => {
    fs.mkdirSync(OUT_DIR, { recursive: true });
    const browser = await chromium.launch({ headless: !HEADED });
    const cycles = [];
    try {
        for (let i = 1; i <= RUNS; i++) {
            if (i > 1) {
                console.log(`\nWaiting ${GAP}s before the next login (login throttling)...`);
                await new Promise((r) => setTimeout(r, GAP * 1000));
            }
            console.log(`\nCycle ${i}/${RUNS}`);
            const cycle = await oneCycle(browser);
            cycles.push(cycle);
            console.log(`  ${'Full cycle'.padEnd(26)} ${String(cycle.total).padStart(6)} ms  (${sec(cycle.total)} s, ${cycle.apiCalls} API calls)`);
        }
    } finally {
        await browser.close();
    }

    const rows = STEPS.map((step, i) => {
        const values = cycles.map((c) => c.times[i]);
        return { name: step.name, median: median(values), min: Math.min(...values), max: Math.max(...values) };
    });
    const totals = cycles.map((c) => c.total);
    const total = { median: median(totals), min: Math.min(...totals), max: Math.max(...totals) };
    const slowest = Math.max(...rows.map((r) => r.median));
    // نفس حدود سرعة الاستجابة المعروفة: لحد ثانية ممتاز، لحد 3 ثواني مقبول، أكتر من كده بطيء
    const color = (ms) => (ms <= 1000 ? '#d7f5dd' : ms <= 3000 ? '#fff0c2' : '#ffd6d6');

    const html = `<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>Sallamat user journey</title>
<style>body{font-family:Segoe UI,Tahoma,sans-serif;margin:24px;color:#1c2430}table{border-collapse:collapse;min-width:640px}td,th{border:1px solid #ccd;padding:6px 12px}th{background:#e6f1f3}
.bar{height:12px;background:#1a73e8;border-radius:3px}.total td{font-weight:bold;background:#eef4fd}.note{color:#5b6675;font-size:13px}</style>
<h2>رحلة مستخدم كاملة على الموقع – ${new Date().toLocaleString('en-GB')}</h2>
<p>${WEB} · مستخدم واحد · ${RUNS} لفة · كل لفة من غير cache وبلوجين جديد.</p>
<p style="font-size:20px">الدورة الكاملة: <b dir="ltr">${sec(total.median)} s</b>${RUNS > 1 ? ` (الوسيط · أسرع ${sec(total.min)} s · أبطأ ${sec(total.max)} s)` : ''}</p>
<table><tr><th>#</th><th>الخطوة</th><th>الوسيط ms</th>${RUNS > 1 ? '<th>أسرع</th><th>أبطأ</th>' : ''}<th style="width:200px"></th></tr>
${rows.map((r, i) => `<tr><td>${i + 1}</td><td>${r.name}</td><td style="background:${color(r.median)}">${r.median}</td>${RUNS > 1 ? `<td>${r.min}</td><td>${r.max}</td>` : ''}<td><div class="bar" style="width:${Math.round((r.median / slowest) * 100)}%"></div></td></tr>`).join('\n')}
<tr class="total"><td></td><td>الدورة الكاملة</td><td>${total.median}</td>${RUNS > 1 ? `<td>${total.min}</td><td>${total.max}</td>` : ''}<td></td></tr>
</table>
<p class="note">الوقت = وقت انتظار المستخدم بس: من الضغطة لحد ما داتا الصفحة تتحمل والعنصر الأساسي يظهر. مش محسوب فيه وقت القراية أو الكتابة (think time).<br>
الألوان: أخضر لحد ثانية · أصفر لحد 3 ثواني · أحمر أكتر من 3 ثواني.</p>
</html>`;
    const file = path.join(OUT_DIR, `user-journey-${new Date().toISOString().replace(/[:T]/g, '-').slice(0, 19)}.html`);
    fs.writeFileSync(file, html);
    console.log(`\nFull cycle (median of ${RUNS}): ${sec(total.median)} s\nReport: ${file}`);
})().catch((e) => {
    console.error(e.message);
    process.exit(1);
});
