#!/usr/bin/env node
// nusuk-motion renderer: a scene page → MP4, frame-exact (the page is seeked, never played).
//
//   node render.mjs <scene.html> [--format 16x9|9x16|1x1|4x5] [--fps 30] [--out film.mp4]
//                   [--audio sound.m4a] [--poster 2.5] [--from 0 --to 12] [--sheet 12]
//                   [--crf 18] [--preset veryfast] [--allow-no-library] [--serve] [--check]
//
// Serves three mounts on 127.0.0.1:  /        the scene's own folder (its assets)
//                                    /nm/     this skill (engine, templates, examples)
//                                    /library/ the DL library next to the skills in the plugin
// Exit codes: 0 ok · 2 missing tool (Playwright, Chromium, ffmpeg) · 3 fonts not loaded · 4 DL library missing · 5 scene error
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn, execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SKILL = path.resolve(HERE, '..');
const LIB = path.resolve(SKILL, '..', '..', 'library');
const FORMATS = { '16x9': [1920, 1080], '9x16': [1080, 1920], '1x1': [1080, 1080], '4x5': [1080, 1350] };

// ── arguments ─────────────────────────────────────────────────────────────────────────────────────────
const argv = process.argv.slice(2), opt = { fps: 30, crf: 18, preset: 'veryfast' }, pos = [];
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a.startsWith('--')) { const k = a.slice(2); const flag = ['serve', 'check', 'allow-no-library'].includes(k); opt[k] = flag ? true : argv[++i]; }
  else pos.push(a);
}
if (!pos[0]) { console.error('usage: node render.mjs <scene.html> [--format 9x16] [--fps 30] [--out film.mp4] [--audio a.m4a] [--poster 2.5] [--from 0 --to 12] [--sheet 12] [--serve] [--check]'); process.exit(1); }
const scene = path.resolve(pos[0]);
if (!fs.existsSync(scene)) { console.error('scene not found: ' + scene); process.exit(5); }
const sceneDir = path.dirname(scene);

// ── static server ─────────────────────────────────────────────────────────────────────────────────────
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.mp4': 'video/mp4', '.m4a': 'audio/mp4', '.wav': 'audio/wav', '.mp3': 'audio/mpeg', '.txt': 'text/plain; charset=utf-8', '.md': 'text/plain; charset=utf-8' };
const MOUNTS = [['/nm/', SKILL], ['/library/', LIB], ['/', sceneDir]];
function resolveUrl(u) {
  const p = decodeURIComponent(u.split('?')[0]);
  for (const [m, dir] of MOUNTS) if (p.startsWith(m)) { const f = path.resolve(dir, '.' + p.slice(m.length - 1)); return f.startsWith(path.resolve(dir)) ? f : null; }
  return null;
}
const server = http.createServer((req, res) => {
  let f = resolveUrl(req.url);
  if (f && fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!f || !fs.existsSync(f)) { res.writeHead(404); res.end('not found'); return; }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const PORT = server.address().port, BASE = 'http://127.0.0.1:' + PORT + '/';
const qs = new URLSearchParams(); if (opt.format) qs.set('format', opt.format); qs.set('fps', opt.fps);
const sceneUrl = BASE + encodeURIComponent(path.basename(scene));

if (opt.serve) {
  console.log('Preview: ' + sceneUrl + (opt.format ? '?format=' + opt.format : ''));
  console.log('Gallery: ' + BASE + 'nm/gallery.html  ·  Ctrl+C to stop');
  await new Promise(() => {});
}

// ── tools ─────────────────────────────────────────────────────────────────────────────────────────────
function findPlaywright() {
  const tries = [import.meta.url, path.join(process.cwd(), 'x.js'), ...(process.env.NODE_PATH || '').split(path.delimiter).filter(Boolean).map(d => path.join(d, 'x.js'))];
  try { tries.push(path.join(execSync('npm root -g', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(), 'x.js')); } catch (e) { }
  for (const t of tries) { try { return createRequire(t)('playwright'); } catch (e) { } }
  return null;
}
const pw = findPlaywright();
if (!pw) { console.error('Playwright is not installed. Run: npm i -D playwright && npx playwright install chromium'); server.close(); process.exit(2); }
try { execSync('ffmpeg -version', { stdio: 'ignore' }); } catch (e) { if (!opt.check) { console.error('ffmpeg is not on PATH. Install it (brew install ffmpeg · apt install ffmpeg) and retry.'); server.close(); process.exit(2); } }

// ── load and check the scene ──────────────────────────────────────────────────────────────────────────
const t0 = Date.now();
let browser;
try { browser = await pw.chromium.launch(); } catch (e) { console.error('Chromium failed to start: ' + e.message.split('\n')[0] + '\nRun: npx playwright install chromium'); server.close(); process.exit(2); }
const ctx = await browser.newContext({ viewport: { width: 1920, height: 1920 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() !== 'error') return; const at = (m.location() && m.location().url) || ''; if (/^Failed to load resource/.test(m.text()) && at && !at.startsWith(BASE)) return; errors.push(m.text()); });
const external = new Set();
// renders are offline and deterministic: nothing outside the three mounts loads (the DL's Google Fonts import is replaced by engine/fonts)
await page.route(u => !String(u).startsWith(BASE) && !String(u).startsWith('data:'), r => { try { external.add(new URL(r.request().url()).host); } catch (e) { } r.abort(); });
page.on('requestfailed', r => { if (r.url().startsWith(BASE)) errors.push('request failed: ' + r.url()); });
qs.set('render', '1');
await page.goto(sceneUrl + '?' + qs.toString(), { waitUntil: 'load' });
await page.addStyleTag({ content: 'html,body{margin:0!important;padding:0!important;overflow:hidden!important;background:#000} .nm-stage{position:fixed!important;left:0!important;top:0!important;transform:none!important}' });
const hasApi = await page.waitForFunction(() => window.__nm && window.__nm.ready, null, { timeout: 15000 }).then(() => true).catch(() => false);
if (!hasApi) { console.error('The scene did not expose window.__nm (call NM.film or NM.grid). ' + errors.join(' | ')); await browser.close(); server.close(); process.exit(5); }
await page.evaluate(() => Promise.all(Array.from(document.images).map(i => (i.decode ? i.decode() : Promise.resolve()).catch(() => { }))));   // images decoded before frame 0
const info = await page.evaluate(async () => { const r = await window.__nm.ready; return { fonts: r.fonts, library: r.library, duration: window.__nm.duration, w: window.__nm.w, h: window.__nm.h, fps: window.__nm.fps, format: window.__nm.format }; });
const fail = (code, msg) => { console.error(msg); return browser.close().then(() => { server.close(); process.exit(code); }); };
if (!info.fonts) await fail(3, 'IBM Plex Sans Arabic did not load (engine/fonts). Refusing to render with a fallback font.');
if (!info.library && !opt['allow-no-library']) await fail(4, 'The DL library did not load (expected at ' + LIB + '). Pass --allow-no-library for scenes that use no DL components.');
if (errors.length) await fail(5, 'The scene reported errors:\n  ' + errors.join('\n  '));
if (external.size) console.log('Blocked outside requests (rendering offline): ' + Array.from(external).join(', '));
console.log('Scene ' + path.basename(scene) + ' · ' + info.format + ' ' + info.w + '×' + info.h + ' · ' + info.duration.toFixed(2) + ' s · fonts ok · library ' + (info.library ? 'ok' : 'not used'));
if (opt.check) { await browser.close(); server.close(); process.exit(0); }
// stills: --stills 0.5,2,7.25 writes PNG frames next to the output and stops (QA without encoding)
if (opt.stills) {
  await page.setViewportSize({ width: info.w, height: info.h });
  const base = path.resolve(opt.out || scene.replace(/\.html?$/i, '')).replace(/\.mp4$/, '');
  for (const s of String(opt.stills).split(',')) { await page.evaluate(t => window.__nm.seek(t), +s); await page.screenshot({ path: base + '-' + (+s).toFixed(2) + 's.png', clip: { x: 0, y: 0, width: info.w, height: info.h } }); }
  if (errors.length) await fail(5, 'The scene reported errors:\n  ' + errors.join('\n  '));
  console.log('Stills: ' + String(opt.stills)); await browser.close(); server.close(); process.exit(0);
}

// ── render ────────────────────────────────────────────────────────────────────────────────────────────
const fps = +opt.fps, from = Math.max(0, +(opt.from || 0)), to = Math.min(info.duration, opt.to !== undefined ? +opt.to : info.duration);
const N = Math.max(1, Math.round((to - from) * fps));
const out = path.resolve(opt.out || scene.replace(/\.html?$/i, '') + '-' + info.format + '.mp4');
await page.setViewportSize({ width: info.w, height: info.h });
const args = ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-'];
if (opt.audio) args.push('-i', path.resolve(opt.audio));
args.push('-c:v', 'libx264', '-preset', opt.preset, '-crf', String(opt.crf), '-pix_fmt', 'yuv420p', '-r', String(fps));
if (opt.audio) args.push('-c:a', 'aac', '-b:a', '192k', '-shortest');
args.push('-movflags', '+faststart', out);
fs.mkdirSync(path.dirname(out), { recursive: true });
const ff = spawn('ffmpeg', args, { stdio: ['pipe', 'inherit', 'inherit'] });
let ffExited = false;
const ffDone = new Promise(r => ff.on('close', c => { ffExited = true; r(c); }));
ff.stdin.on('error', () => { });   // EPIPE when ffmpeg stops early; reported below
const clip = { x: 0, y: 0, width: info.w, height: info.h };
for (let i = 0; i < N; i++) {
  const t = from + i / fps;
  await page.evaluate(t => window.__nm.seek(t), t);
  const buf = await page.screenshot({ type: 'jpeg', quality: 95, clip });
  if (ffExited) break;
  if (!ff.stdin.write(buf)) await Promise.race([new Promise(r => ff.stdin.once('drain', r)), ffDone]);
  if (i % fps === 0) process.stdout.write('\r  frame ' + i + '/' + N);
}
ff.stdin.end();
const code = await ffDone;
process.stdout.write('\r  frame ' + N + '/' + N + '\n');
if (code !== 0) await fail(2, 'ffmpeg failed (exit ' + code + ').');
if (opt.poster !== undefined) { await page.evaluate(t => window.__nm.seek(t), +opt.poster); await page.screenshot({ path: out.replace(/\.mp4$/, '-poster.png'), clip }); }
if (errors.length) await fail(5, 'The scene reported errors while rendering:\n  ' + errors.join('\n  '));
await browser.close(); server.close();
if (opt.sheet) {
  const n = +opt.sheet, cols = Math.ceil(Math.sqrt(n)), rows = Math.ceil(n / cols), every = Math.max(1, Math.floor(N / n));
  execSync(['ffmpeg', '-y', '-loglevel', 'error', '-i', JSON.stringify(out), '-vf', JSON.stringify("select='not(mod(n," + every + "))',scale=480:-1,tile=" + cols + 'x' + rows), '-frames:v', '1', JSON.stringify(out.replace(/\.mp4$/, '-sheet.png'))].join(' '));
}
const mb = (fs.statSync(out).size / 1048576).toFixed(1);
console.log('Wrote ' + out + ' · ' + N + ' frames at ' + fps + ' fps · ' + (N / fps).toFixed(2) + ' s · ' + mb + ' MB · ' + ((Date.now() - t0) / 1000).toFixed(1) + ' s to render');
