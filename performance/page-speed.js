// سرعة تحميل الصفحات في المتصفح (مستخدم واحد) ➜ performance/results/page-speed-<وقت>.html
// التشغيل: node page-speed.js [عدد المرات لكل صفحة، الافتراضي 3]
const fs = require('fs');
const path = require('path');
const { chromium } = require('@playwright/test');

const WEB = process.env.CAPTURE_WEB || 'https://demo.sallamaat.com';
const CSV = process.env.CAPTURE_CSV || path.join(__dirname, 'users.csv');
const OUT_DIR = process.env.SPEED_OUT || path.join(__dirname, 'results');
const RUNS = Math.min(Math.max(Number(process.argv[2]) || 3, 1), 10);
const PAGES = ['/home', '/customers', '/manual-campaigns', '/automated-campaigns', '/whatsapp-widget', '/settings'];

const median = (values) => {
    const sorted = values.filter((v) => v !== null).sort((a, b) => a - b);
    return sorted.length ? Math.round(sorted[Math.floor(sorted.length / 2)]) : null;
};

(async () => {
    const [, row] = fs.readFileSync(CSV, 'utf8').split(/\r?\n/);
    const [email, password] = row.split(',').map((v) => v.replace(/^"|"$/g, ''));

    const browser = await chromium.launch();
    const auth = await browser.newContext();
    const { csrfToken } = await (await auth.request.get(`${WEB}/api/auth/csrf`)).json();
    const login = await auth.request.post(`${WEB}/api/auth/callback/credentials`, {
        headers: { 'X-Auth-Return-Redirect': '1', Origin: WEB },
        form: { email, password, csrfToken, callbackUrl: '/home' },
    });
    if (!login.ok() || (await login.text()).includes('error=')) {
        await browser.close();
        throw new Error('Login failed. Check users.csv, or wait 2 minutes (login throttling).');
    }
    const storageState = await auth.storageState();
    await auth.close();

    const rows = [];
    for (const route of PAGES) {
        const runs = [];
        for (let i = 0; i < RUNS; i++) {
            // context جديد كل مرة = من غير cache (أول زيارة)
            const context = await browser.newContext({ storageState, viewport: { width: 1366, height: 768 } });
            await context.addInitScript(() => {
                window.__lcp = null;
                new PerformanceObserver((list) => {
                    for (const entry of list.getEntries()) window.__lcp = entry.startTime;
                }).observe({ type: 'largest-contentful-paint', buffered: true });
            });
            const page = await context.newPage();
            let requests = 0;
            const sizes = [];
            page.on('requestfinished', (request) => {
                requests++;
                sizes.push(request.sizes().then((s) => s.responseBodySize + s.responseHeadersSize).catch(() => 0));
            });

            const started = Date.now();
            await page.goto(WEB + route, { waitUntil: 'load', timeout: 60000 });
            await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
            const settled = Date.now() - started;

            const timing = await page.evaluate(() => {
                const nav = performance.getEntriesByType('navigation')[0];
                const fcp = performance.getEntriesByName('first-contentful-paint')[0];
                return { ttfb: nav.responseStart, fcp: fcp ? fcp.startTime : null, lcp: window.__lcp, load: nav.loadEventEnd };
            });
            const bytes = (await Promise.all(sizes)).reduce((a, b) => a + b, 0);
            runs.push({ ...timing, settled, requests, kb: bytes / 1024 });
            await context.close();
        }
        const result = { route };
        for (const key of ['ttfb', 'fcp', 'lcp', 'load', 'settled', 'requests', 'kb']) result[key] = median(runs.map((r) => r[key]));
        rows.push(result);
        console.log(`${route.padEnd(22)} FCP ${result.fcp}ms | LCP ${result.lcp}ms | load ${result.load}ms | ${result.kb} KB`);
    }
    await browser.close();

    // حدود Google للـ LCP: لحد 2.5 ثانية كويس، فوق 4 ثواني ضعيف
    const color = (lcp) => (lcp === null ? '' : lcp <= 2500 ? '#d7f5dd' : lcp <= 4000 ? '#fff0c2' : '#ffd6d6');
    const cell = (v) => `<td>${v ?? '-'}</td>`;
    const html = `<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>Sallamat page speed</title>
<style>body{font-family:Segoe UI,Tahoma,sans-serif;margin:24px}table{border-collapse:collapse}td,th{border:1px solid #ccd;padding:6px 12px}th{background:#e6f1f3}</style>
<h2>سرعة تحميل الصفحات – ${new Date().toLocaleString('en-GB')}</h2>
<p>الوسيط من ${RUNS} مرات، من غير cache، مستخدم واحد. الأوقات بالمللي ثانية.</p>
<table><tr><th>الصفحة</th><th>TTFB</th><th>FCP</th><th>LCP</th><th>Load</th><th>الشبكة هديت</th><th>عدد الطلبات</th><th>KB</th></tr>
${rows.map((r) => `<tr><td dir="ltr">${r.route}</td>${cell(r.ttfb)}${cell(r.fcp)}<td style="background:${color(r.lcp)}">${r.lcp ?? '-'}</td>${cell(r.load)}${cell(r.settled)}${cell(r.requests)}${cell(r.kb)}</tr>`).join('\n')}
</table></html>`;

    fs.mkdirSync(OUT_DIR, { recursive: true });
    const file = path.join(OUT_DIR, `page-speed-${new Date().toISOString().replace(/[:T]/g, '-').slice(0, 19)}.html`);
    fs.writeFileSync(file, html);
    console.log(`\nReport: ${file}`);
})().catch((e) => {
    console.error(e.message);
    process.exit(1);
});
