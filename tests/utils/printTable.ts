/**
 * طباعة جدول فيه عربي – بديل console.table.
 *
 * مشكلة console.table مع العربي:
 *   الـ HTML report (والمتصفح عمومًا) بيطبق bidi على السطر كله ➜ الخلايا العربي اللي جنب بعض
 *   بتبدّل أماكنها، والأرقام (مرجع الدفع / التاريخ / المبلغ) بتتقسم وتتنقل لعمود تاني.
 *
 * الحل:
 *   - كل خلية بتتلف بـ LRI … PDI (U+2066 / U+2069) ➜ كل خلية معزولة لوحدها والأعمدة بتفضل في مكانها
 *     (التيرمنال بيشيل الحروف دي في arabicTerminal.ts قبل ما يعكس العربي)
 *   - القيم بتتنضف: حروف الاتجاه المخفية بتتشال، "−" ➜ "-"، "09/12/2026 · 14:42" ➜ "09/12/2026 14:42"
 */

const BIDI_MARKS = /[‎‏‪-‮⁦-⁩]/g;
const LRI = '⁦';
const PDI = '⁩';

/** نص الخلية بعد التنضيف */
export function cleanCell(value: unknown): string {
    if (value === null || value === undefined) return '';
    return String(value)
        .replace(BIDI_MARKS, '')
        .replace(/−/g, '-')
        .replace(/\s*·\s*/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

/** طول النص زي ما بيظهر (بالحروف مش بالـ UTF-16 units) */
const width = (s: string) => [...s].length;

/**
 * يطبع rows كجدول بإطار، بعمود "#" للترتيب.
 * columns (اختياري) ➜ الأعمدة وترتيبها؛ من غيره بياخد مفاتيح أول صف.
 */
export function printTable(rows: Record<string, unknown>[], columns?: string[]) {
    if (!rows.length) return;
    const keys = columns ?? Object.keys(rows[0]);
    const header = ['#', ...keys];
    const body = rows.map((row, i) => [String(i), ...keys.map((k) => cleanCell(row[k]))]);
    const widths = header.map((h, c) => Math.max(width(h), ...body.map((r) => width(r[c]))));

    const line = (l: string, m: string, r: string) => l + widths.map((w) => '─'.repeat(w + 2)).join(m) + r;
    const row = (cells: string[]) =>
        '│' + cells.map((cell, c) => ` ${LRI}${cell}${PDI}${' '.repeat(widths[c] - width(cell))} `).join('│') + '│';

    console.log([
        line('┌', '┬', '┐'),
        row(header),
        line('├', '┼', '┤'),
        ...body.map(row),
        line('└', '┴', '┘'),
    ].join('\n'));
}
