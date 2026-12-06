#!/usr/bin/env node
// QA for the library: node tools/check.mjs  → builds every gallery demo in Chromium, seeks each to three times,
// and fails (exit 1) on any demo or page error. Then checks that each example and template loads with fonts and the DL library.
import path from 'node:path';
import { execSync, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
const SKILL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
function findPlaywright() {
  const tries = [import.meta.url, path.join(process.cwd(), 'x.js'), ...(process.env.NODE_PATH || '').split(path.delimiter).filter(Boolean).map(d => path.join(d, 'x.js'))];
  try { tries.push(path.join(execSync('npm root -g', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(), 'x.js')); } catch (e) { }
  for (const t of tries) { try { return createRequire(t)('playwright'); } catch (e) { } }
  return null;
}
const pw = findPlaywright();
if (!pw) { console.error('Playwright is not installed: npm i -D playwright && npx playwright install chromium'); process.exit(2); }
const b = await pw.chromium.launch(), pg = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errs = []; pg.on('pageerror', e => errs.push(e.message)); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
await pg.goto(pathToFileURL(path.join(SKILL, 'gallery.html')).href);
await pg.waitForFunction(() => document.querySelectorAll('.card').length > 0, null, { timeout: 20000 });
const res = await pg.evaluate(async () => {
  const NM = window.NM, out = { cells: 0, variants: 0, bad: [] };
  // every variant of every preset, in an offscreen 480 × 270 cell, seeked to 0, the middle and the end
  const host = document.createElement('div'); host.style.cssText = 'position:absolute;left:-5000px;top:0;width:480px;height:270px'; document.body.appendChild(host);
  for (const k in NM.presets) for (const v of (NM.presets[k].variants || ['default'])) {
    host.innerHTML = ''; const cell = NM.box(host), tl = NM.timeline(); out.variants++;
    try { const d = NM.presets[k].demo(cell, v, tl) || tl.duration; [0, d / 2, d].forEach(t => tl.seek(t)); } catch (e) { out.bad.push(k + ':' + v + ' ' + e.message); }
  }
  out.cells = document.querySelectorAll('.card').length;
  return out;
});
await b.close();
console.log('Gallery: ' + res.cells + ' cards · ' + res.variants + ' preset variants built and seeked · ' + res.bad.length + ' failures');
res.bad.forEach(x => console.log('  ✗ ' + x)); errs.forEach(e => console.log('  ! ' + e));
let fail = res.bad.length + errs.length;
for (const f of ['examples/golf-carts-intro.html', 'examples/reel-2x2.html', 'templates/feature-intro.html', 'templates/grid-reel.html']) {
  const r = spawnSync(process.execPath, [path.join(SKILL, 'render/render.mjs'), path.join(SKILL, f), '--check'], { encoding: 'utf8' });
  console.log((r.status === 0 ? '  ✓ ' : '  ✗ ') + f + ' · ' + ((r.stdout || '') + (r.stderr || '')).trim().split('\n').pop());
  if (r.status !== 0) fail++;
}
process.exit(fail ? 1 : 0);
