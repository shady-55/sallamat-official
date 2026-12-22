/**
 * بيحوّل نتيجة Playwright (JSON reporter) لملخص Markdown بيظهر في صفحة الرن على GitHub.
 *   node .github/scripts/test-summary.js ci-results/results.json >> "$GITHUB_STEP_SUMMARY"
 */
const fs = require('fs');

const file = process.argv[2] || 'ci-results/results.json';
if (!fs.existsSync(file)) {
  console.log(`### ⚠️ No test results\n\n\`${file}\` was not created (the run probably stopped before the tests started).`);
  process.exit(0);
}

const report = JSON.parse(fs.readFileSync(file, 'utf8'));
const s = report.stats || {};
const minutes = Math.round((s.duration || 0) / 60000);

// كل التستات اللي وقعت (حتى بعد الـ retries) مع الملف والبراوزر
const failed = [];
const walk = (suite, titles = []) => {
  const path = suite.title ? [...titles, suite.title] : titles;
  for (const spec of suite.specs || []) {
    for (const t of spec.tests || []) {
      if (t.status !== 'unexpected') continue;
      const bug = (spec.tags || []).includes('bug') || /@bug/.test([...path, spec.title].join(' '));
      failed.push({ file: spec.file, title: [...path.slice(1), spec.title].join(' › '), project: t.projectName, bug });
    }
  }
  for (const child of suite.suites || []) walk(child, path);
};
for (const suite of report.suites || []) walk(suite);

const icon = s.unexpected ? '❌' : '✅';
const lines = [
  `### ${icon} Playwright – ${process.env.SUITE || 'tests'}`,
  '',
  '| ✅ Passed | ❌ Failed | ⚠️ Flaky | ⏭️ Skipped | ⏱️ Duration |',
  '|---|---|---|---|---|',
  `| ${s.expected || 0} | ${s.unexpected || 0} | ${s.flaky || 0} | ${s.skipped || 0} | ${minutes} min |`,
  '',
];

if (failed.length) {
  const bugs = failed.filter((f) => f.bug).length;
  lines.push(`**Failed tests** (${failed.length}${bugs ? `, ${bugs} of them known bugs 🐞` : ''}):`, '');
  lines.push('| Test | File | Browser |', '|---|---|---|');
  for (const f of failed) lines.push(`| ${f.bug ? '🐞 ' : ''}${f.title.replace(/\|/g, '\\|')} | \`${f.file}\` | ${f.project} |`);
  lines.push('');
}

lines.push('Full report (screenshots / video / trace): **Artifacts** at the bottom of this page.');
console.log(lines.join('\n'));
