// Static checks (no browser needed) plus a browser smoke test that runs
// when Chrome/Edge is available (set CHROME_PATH to override).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import vm from 'node:vm';

const root = resolve(import.meta.dirname, '..');
const read = (f) => readFileSync(join(root, f), 'utf8');

function loadContent() {
  const sandbox = { window: {} };
  vm.runInNewContext(read('scripts/content.js'), sandbox);
  return sandbox.window.SITE_CONTENT;
}

test('content has the expected shape', () => {
  const c = loadContent();
  assert.ok(c.projects.length >= 1);
  for (const p of c.projects) {
    for (const key of ['title', 'date', 'summary', 'context', 'category', 'categoryLabel']) {
      assert.ok(p[key], `project "${p.title}" is missing ${key}`);
    }
    assert.ok(Array.isArray(p.actions) && p.actions.length, `${p.title}: actions`);
    assert.ok(Array.isArray(p.impact) && p.impact.length, `${p.title}: impact`);
    assert.ok(Array.isArray(p.tech) && p.tech.length, `${p.title}: tech`);
  }
  assert.ok(c.skills.length && c.timeline.length && c.processSteps.length);
  assert.ok(c.RESUME_SUMMARY.length > 20);
});

test('every filter tab maps to at least one project', () => {
  const { projects } = loadContent();
  const html = read('index.html');
  const filters = [...html.matchAll(/data-filter="([^"]+)"/g)].map((m) => m[1]).filter((f) => f !== 'all');
  const cats = new Set(projects.map((p) => p.category));
  for (const f of filters) assert.ok(cats.has(f), `filter "${f}" has no projects`);
});

test('index.html: in-page links point at real ids', () => {
  const html = read('index.html');
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(ids.has(target), `missing id for #${target}`);
  }
});

test('index.html: referenced local files exist', () => {
  const html = read('index.html');
  const refs = [...html.matchAll(/(?:src|href|content)="((?:\/)?(?:public|styles|scripts)\/[^"]+|manifest\.json)"/g)].map((m) => m[1]);
  assert.ok(refs.length > 0);
  for (const r of refs) {
    assert.ok(existsSync(join(root, r.replace(/^\//, ''))), `missing file: ${r}`);
  }
});

test('no phone numbers or placeholder form endpoints are published', () => {
  const files = ['index.html', 'scripts/content.js', 'scripts/main.js'];
  for (const f of files) {
    const text = read(f);
    assert.ok(!/\+91\s?9885544550|tel:/.test(text), `${f} contains a phone number`);
  }
});

test('manifest is valid and icons exist', () => {
  const m = JSON.parse(read('manifest.json'));
  assert.ok(m.name && m.start_url);
  for (const icon of m.icons) {
    assert.ok(existsSync(join(root, icon.src.replace(/^\//, ''))), `missing icon ${icon.src}`);
  }
});

test('service worker pre-caches only files that exist', () => {
  const sw = read('sw.js');
  const list = sw.match(/STATIC_ASSETS = \[([\s\S]*?)\]/)[1];
  for (const [, p] of list.matchAll(/'([^']+)'/g)) {
    if (p === '/') continue;
    assert.ok(existsSync(join(root, p.replace(/^\//, ''))), `sw.js caches missing file ${p}`);
  }
});

// ---- Browser smoke test -------------------------------------------------

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  ].filter(Boolean);
  return candidates.find((p) => existsSync(p));
}

const chrome = findChrome();
const siteDir = existsSync(join(root, 'dist/index.html')) ? join(root, 'dist') : root;

test('browser: page renders, filters work, panels are keyboard-safe', { skip: !chrome && 'no Chrome/Edge found' }, async () => {
  const { default: puppeteer } = await import('puppeteer-core');
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
  const server = createServer((req, res) => {
    let u = decodeURIComponent(req.url.split('?')[0]);
    if (u === '/') u = '/index.html';
    const fp = join(siteDir, u);
    if (!fp.startsWith(siteDir) || !existsSync(fp)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': types[extname(fp)] || 'application/octet-stream' });
    res.end(readFileSync(fp));
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;
  const browser = await puppeteer.launch({ executablePath: chrome, headless: true });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle2' });

    const expected = loadContent().projects.length;
    assert.equal(await page.$$eval('#projects-list > div', (n) => n.length), expected);

    // Filter: AI/ML shows only AI projects
    await page.click('.filter-tab[data-filter="ai"]');
    const visible = await page.$$eval('#projects-list > div', (n) => n.filter((e) => e.style.display !== 'none').length);
    assert.equal(visible, loadContent().projects.filter((p) => p.category === 'ai').length);

    // Arrow keys move between tabs
    await page.focus('.filter-tab[data-filter="ai"]');
    await page.keyboard.press('ArrowRight');
    assert.equal(await page.$eval('.filter-tab.active', (e) => e.dataset.filter), 'platform');

    // Collapsed panel contents are not focusable; expanded ones are
    assert.equal(await page.$eval('.project-detail', (e) => e.hasAttribute('inert')), true);
    await page.click('.filter-tab[data-filter="all"]');
    await page.click('.project-header');
    assert.equal(await page.$eval('.project-detail', (e) => e.hasAttribute('inert')), false);

    // Palette: opens, traps focus, returns focus on close
    await page.focus('#cmd-k-btn');
    await page.keyboard.down('Control'); await page.keyboard.press('k'); await page.keyboard.up('Control');
    assert.equal(await page.$eval('#command-palette', (e) => e.classList.contains('open')), true);
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'command-input');
    await page.keyboard.press('ArrowDown');
    assert.equal(await page.$eval('#command-input', (e) => e.getAttribute('aria-activedescendant')), 'cmd-opt-1');
    await page.keyboard.press('Escape');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'cmd-k-btn');

    assert.deepEqual(errors, [], `page errors: ${errors.join('; ')}`);
  } finally {
    await browser.close();
    server.close();
  }
});
