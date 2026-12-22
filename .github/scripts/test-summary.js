/**
 * بيحوّل نتيجة Playwright (JSON reporter) لملخص Markdown بيظهر في صفحة الرن على GitHub.
 *   node .github/scripts/test-summary.js ci-results/results.json >> "$GITHUB_STEP_SUMMARY"
 */
const fs = require('fs');

const file = process.argv[2] || 'ci-results/results.json';
if (!fs.existsSync(file)) {
  console.log(`### ⚠️ No test results\n\nThe run stopped before the tests started. See **Annotations** below for the reason.`);
  process.exit(0);
}

const report = JSON.parse(fs.readFileSync(file, 'utf8'));
const s = report.stats || {};
const minutes = Math.round((s.duration || 0) / 60000);

// كل التستات مقسّمة حسب النتيجة (failed = وقع حتى بعد الـ retries، flaky = وقع وبعدين نجح في retry)
const byStatus = { unexpected: [], flaky: [], expected: [], skipped: [] };
const walk = (suite, titles = []) => {
  const path = suite.title ? [...titles, suite.title] : titles;
  for (const spec of suite.specs || []) {
    for (const t of spec.tests || []) {
      const bug = (spec.tags || []).includes('bug') || /@bug/.test([...path, spec.title].join(' '));
      const ms = (t.results || []).reduce((sum, r) => sum + (r.duration || 0), 0);
      (byStatus[t.status] || byStatus.expected).push({
        file: spec.file, title: [...path.slice(1), spec.title].join(' › '), project: t.projectName, bug, ms,
      });
    }
  }
  for (const child of suite.suites || []) walk(child, path);
};
for (const suite of report.suites || []) walk(suite);

const seconds = (ms) => `${(ms / 1000).toFixed(1)}s`;
const table = (tests) => [
  '| Test | File | Browser | Time |',
  '|---|---|---|---|',
  ...tests.map((t) => `| ${t.bug ? '🐞 ' : ''}${t.title.replace(/\|/g, '\\|')} | \`${t.file}\` | ${t.project} | ${seconds(t.ms)} |`),
];
// قايمة مقفولة بتتفتح بدوسة (عشان الـ regression فيه مئات التستات)
const collapsible = (label, tests) => (tests.length
  ? ['<details>', `<summary>${label} (${tests.length})</summary>`, '', ...table(tests), '', '</details>', '']
  : []);

// مفيش ولا تست اتشغل (مثلًا suite = smoke على ملف مش عليه @smoke) ➜ مش نجاح
const total = Object.values(byStatus).reduce((n, list) => n + list.length, 0);
if (!total) {
  console.log(`### ⚠️ Playwright – ${process.env.SUITE || 'tests'}: no tests ran\n\nNo test matched this run. See **Annotations** below for the reason.`);
  process.exit(0);
}

const failed = byStatus.unexpected;
const icon = failed.length ? '❌' : '✅';
const lines = [
  `### ${icon} Playwright – ${process.env.SUITE || 'tests'}`,
  '',
  '| ✅ Passed | ❌ Failed | ⚠️ Flaky | ⏭️ Skipped | ⏱️ Duration |',
  '|---|---|---|---|---|',
  `| ${s.expected || 0} | ${s.unexpected || 0} | ${s.flaky || 0} | ${s.skipped || 0} | ${minutes} min |`,
  '',
];

// اللي وقع بيفضل ظاهر على طول، والباقي في قوايم مقفولة
if (failed.length) {
  const bugs = failed.filter((f) => f.bug).length;
  lines.push(`**❌ Failed tests** (${failed.length}${bugs ? `, ${bugs} of them known bugs 🐞` : ''}):`, '', ...table(failed), '');
}
lines.push(
  ...collapsible('⚠️ Flaky tests – failed first, passed on retry', byStatus.flaky),
  ...collapsible('✅ Passed tests', byStatus.expected),
  ...collapsible('⏭️ Skipped tests', byStatus.skipped),
);

lines.push('Full report (screenshots / video / trace): **Artifacts** at the bottom of this page.');
console.log(lines.join('\n'));
