// Verifies the build, the bundled data and the translations. Usage: node tools/check.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const problems = [];
const check = (ok, message) => { if (!ok) problems.push(message); };

// Translations: every language has every key, category and ranking name, with the same placeholders.
const win = {};
vm.runInNewContext(read('src/i18n.js'), { window: win });
const langs = win.SP_LANGS || [];
const dict = win.SP_I18N || {};
const en = dict.en || {};
const slots = (s) => (String(s).match(/\{\w+\}/g) || []).sort().join();
check(langs.length >= 2 && langs[0] === 'en', 'SP_LANGS must start with en');
for (const lang of langs) {
  const d = dict[lang];
  if (!d) { problems.push(`i18n: ${lang} is listed but has no strings`); continue; }
  for (const key of Object.keys(en)) {
    if (typeof en[key] === 'string') {
      check(typeof d[key] === 'string' && d[key] !== '', `i18n: ${lang} is missing "${key}"`);
      check(slots(d[key] ?? '') === slots(en[key]), `i18n: ${lang} "${key}" has different placeholders`);
    } else {
      for (const sub of Object.keys(en[key])) check(d[key] && d[key][sub], `i18n: ${lang} is missing ${key}.${sub}`);
    }
  }
}
const source = read('src/index.src.html');
for (const m of source.matchAll(/data-(?:k|al)="([^"]+)"/g)) check(m[1] in en, `i18n: the page uses "${m[1]}" but en does not define it`);
for (const m of source.matchAll(/<option value="([a-z]{2})" lang=/g)) check(langs.includes(m[1]), `language menu offers ${m[1]} but SP_LANGS does not`);

// Bundled data.
const catalog = JSON.parse(read('data/catalog.json'));
const rows = catalog.rows || [];
check(rows.length >= 200 && rows.length <= 2000, `catalog.json has ${rows.length} rows, expected 200 to 2000`);
for (const key of ['skill_key', 'skill', 'platform', 'category', 'lists']) check(rows.every((r) => r[key]), `catalog.json: a row is missing ${key}`);
check(new Set(rows.map((r) => r.skill_key)).size === rows.length, 'catalog.json: skill_key is not unique');
check((catalog.meta || []).some((m) => m.label === 'Snapshot date' && /^\d{4}-\d{2}-\d{2}$/.test(m.value)), 'catalog.json: no snapshot date');
const csvHead = (p) => read(p).split('\n')[0];
const csvRows = (p) => read(p).trim().split('\n').length - 1;
check(csvHead('data/repos.csv').startsWith('rank,repo,stars,'), 'repos.csv: unexpected header');
check(csvHead('data/vendors.csv').startsWith('rank,platform,vendor,'), 'vendors.csv: unexpected header');
check(csvRows('data/repos.csv') >= 20 && csvRows('data/vendors.csv') >= 20, 'repos.csv or vendors.csv has fewer than 20 rows');

// Build output.
for (const f of ['index.html', 'site.css', 'app.js', 'shim.js', 'i18n.js', 'd3.min.js', '_headers', 'favicon.svg', 'data/catalog.json', 'data/repos.csv', 'data/vendors.csv']) {
  check(fs.existsSync(path.join(root, 'dist', f)), `dist/${f} is missing: run python3 tools/build.py first`);
}
if (fs.existsSync(path.join(root, 'dist/index.html'))) {
  const html = read('dist/index.html');
  check(!/<script(?![^>]*\bsrc=)/.test(html), 'dist/index.html has an inline script, which the Content Security Policy blocks');
  check(!read('dist/shim.js').includes('csvParse('), 'shim.js uses d3.csvParse, which needs eval and is blocked by the Content Security Policy');
  for (const f of fs.readdirSync(path.join(root, 'assets/fonts')).filter((x) => x.endsWith('.woff2'))) check(read('dist/site.css').includes('fonts/' + f), `site.css does not reference ${f}`);
}

if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} problem(s)`);
  process.exit(1);
}
console.log(`ok: ${langs.length} languages x ${Object.keys(en).length} keys, ${rows.length} skills, ${csvRows('data/repos.csv')} repos, ${csvRows('data/vendors.csv')} publishers`);
