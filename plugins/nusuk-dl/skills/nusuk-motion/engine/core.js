/* nusuk-motion engine · core (Proposed, DESIGN.md 3.10.0)
   A film is a pure function of time: every track computes its state from t, so a frame looks the same
   whether you play to it, seek to it or render it. No CSS transitions or animations drive anything here.
   Globals: window.NM (the engine) and window.__nm (what the renderer drives). */
(function (g) {
  'use strict';
  const NM = g.NM = g.NM || {};
  NM.version = '1.0.0';

  // ── DL tokens the engine needs even without the library (values from tokens.css, 3.12) ─────────────
  NM.tok = {
    ink: '#070808', white: '#ffffff', ivory: '#f5f5f5', pearl: '#e5e5e6', mist: '#cbcccd', smoke: '#97999b',
    ash: '#636669', slate: '#303336', charcoal: '#171a1c', graphite: '#0b0d0e', screen: '#f1f3f4',
    illumination: '#d99726', longing: '#f5b13d', gold: '#eab355', green: '#47874a', teal: '#3b8c87',
    deepBlue: '#16125f', rose: '#c97b84', terracotta: '#c1624c', sand: '#b8aa96', lilac: '#9c7bc9',
    font: '"IBM Plex Sans Arabic", "IBM Plex Sans", system-ui, sans-serif',
    // M8 durations (seconds) and the film scale (films run 1.5–2× the in-app tokens)
    d: { press: 0.1, ui: 0.25, page: 0.4 }, film: 1.75,
  };
  NM.formats = { '16x9': [1920, 1080], '9x16': [1080, 1920], '1x1': [1080, 1080], '4x5': [1080, 1350] };

  // ── easing ───────────────────────────────────────────────────────────────────────────────────────────
  function bezier(x1, y1, x2, y2) {
    const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
    const sx = t => ((ax * t + bx) * t + cx) * t, sy = t => ((ay * t + by) * t + cy) * t, dx = t => (3 * ax * t + 2 * bx) * t + cx;
    return x => {
      if (x <= 0) return 0; if (x >= 1) return 1;
      let t = x;
      for (let i = 0; i < 8; i++) { const e = sx(t) - x, d = dx(t); if (Math.abs(e) < 1e-6 || Math.abs(d) < 1e-6) break; t -= e / d; }
      let lo = 0, hi = 1; for (let i = 0; i < 20 && Math.abs(sx(t) - x) > 1e-6; i++) { if (sx(t) < x) lo = t; else hi = t; t = (lo + hi) / 2; }
      return sy(t);
    };
  }
  NM.bezier = bezier;
  NM.ease = {
    linear: t => t,
    out: bezier(0, 0, 0.2, 1),            // M8 ease-out: arrivals
    in: bezier(0.4, 0, 1, 1),             // M8 ease-in: exits
    inOut: bezier(0.4, 0, 0.2, 1),        // M8 ease-in-out: moves
    // settle: one small overshoot at most (needles, medallions); never on worship content
    settle: t => t >= 1 ? 1 : 1 - Math.exp(-6 * t) * Math.cos(t * Math.PI * 1.25) * (1 - t),
    sine: t => 0.5 - 0.5 * Math.cos(Math.PI * t),
  };
  const E = name => typeof name === 'function' ? name : (NM.ease[name || 'out'] || NM.ease.out);

  // ── small helpers ────────────────────────────────────────────────────────────────────────────────────
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, p) => a + (b - a) * p;
  NM.clamp = clamp; NM.lerp = lerp;
  NM.range = (p, a, b) => clamp((p - a) / (b - a));     // re-map p inside [a, b] to 0..1
  NM.rng = function (seed) { let s = seed >>> 0 || 1; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  NM.hex = function (h) { const m = /^rgba?\(([^)]+)\)/.exec(h); if (m) return m[1].split(',').slice(0, 3).map(v => Math.round(parseFloat(v))); h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };   // #hex or rgb()
  NM.mix = function (a, b, p) { const x = NM.hex(a), y = NM.hex(b); return 'rgb(' + x.map((v, i) => Math.round(lerp(v, y[i], p))).join(',') + ')'; };
  NM.rgba = function (h, a) { const x = NM.hex(h); return 'rgba(' + x.join(',') + ',' + a + ')'; };
  NM.isRTL = s => /[֐-ࣿיִ-﷿ﹰ-﻿]/.test(s || '');
  // Western digits always (writing guide: 0–9), grouping with commas
  NM.num = function (v, o = {}) {
    const d = o.decimals || 0, s = Math.abs(v).toFixed(d).split('.');
    s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, o.group === false ? '' : ',');
    return (v < 0 ? '−' : (o.sign && v > 0 ? '+' : '')) + (o.prefix || '') + s.join('.') + (o.suffix || '');
  };

  NM.el = function (tag, attrs, parent) {
    const e = document.createElement(tag);
    for (const k in (attrs || {})) {
      const v = attrs[k];
      if (k === 'style' && typeof v === 'object') Object.assign(e.style, v);
      else if (k === 'text') e.textContent = v;
      else if (k === 'html') e.innerHTML = v;
      else if (k === 'class') e.className = v;
      else e.setAttribute(k, v);
    }
    if (parent) parent.appendChild(e);
    return e;
  };
  NM.svg = function (tag, attrs, parent) {
    const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const k in (attrs || {})) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  NM.css = (e, s) => { Object.assign(e.style, s); return e; };
  // an SVG canvas the size of its host, in host pixels
  NM.svgIn = function (host, s) {
    const w = host.clientWidth, h = host.clientHeight;
    const e = NM.svg('svg', { width: w, height: h, viewBox: '0 0 ' + w + ' ' + h, style: 'position:absolute;left:0;top:0;overflow:visible;' + (s || '') }, host);
    e.w = w; e.h = h; return e;
  };
  // four-point star (sparkles) and eight-point star (khatam) paths centred on x, y
  NM.star4 = function (x, y, r, k) { k = k || 0.28; let d = ''; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 - Math.PI / 2, q = i % 2 ? r * k : r; d += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(2) + ' ' + (y + q * Math.sin(a)).toFixed(2); } return d + 'Z'; };
  NM.star8 = function (x, y, r, k) { k = k || 0.76; let d = ''; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8 - Math.PI / 2, q = i % 2 ? r * k : r; d += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(2) + ' ' + (y + q * Math.sin(a)).toFixed(2); } return d + 'Z'; };
  // time at which an ease reaches q (to sync events with an eased head)
  NM.inv = function (ease, q) { const f = E(ease); let lo = 0, hi = 1; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (f(m) < q) lo = m; else hi = m; } return (lo + hi) / 2; };
  // where the engine lives, and the DL library next to it in the plugin (skills/nusuk-motion/engine → ../../../library)
  NM.base = (g.document && g.document.currentScript && g.document.currentScript.src) ? g.document.currentScript.src.replace(/[^/]*$/, '') : './';
  NM.lib = NM.base + '../../../library/';
  NM.asset = p => NM.lib + 'assets/' + p;
  NM.logo = (tone) => NM.asset('Logos/nusuk-logo-' + (tone || 'ink') + '.svg');
  NM.box = function (parent, s) { return NM.el('div', { style: Object.assign({ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%' }, s || {}) }, parent); };
  // centred absolute container
  NM.center = function (parent, s) { return NM.el('div', { style: Object.assign({ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }, s || {}) }, parent); };
  NM.text = function (parent, str, s) {
    const rtl = NM.isRTL(str);
    return NM.el('div', { text: str, dir: rtl ? 'rtl' : 'ltr', style: Object.assign({ fontFamily: NM.tok.font, fontWeight: 300, color: NM.tok.ink, fontSize: '64px', lineHeight: 1.28, textAlign: 'center', whiteSpace: 'pre-wrap' }, s || {}) }, parent);
  };

  // Words, never letters, for Arabic: letters join, so splitting them would break the script.
  NM.split = {
    words(e) {
      const txt = e.textContent; e.textContent = '';
      const parts = txt.split(/(\s+)/), words = [];
      parts.forEach(p => {
        if (!p) return;
        if (/^\s+$/.test(p)) { e.appendChild(document.createTextNode(p)); return; }
        const w = NM.el('span', { text: p, style: { display: 'inline-block', willChange: 'transform, opacity, filter' } }, e);
        words.push(w);
      });
      return words;
    },
    // Latin only: per-character spans for counters and odometers; refuses Arabic
    chars(e) {
      const txt = e.textContent;
      if (NM.isRTL(txt)) return NM.split.words(e);
      e.textContent = '';
      return Array.from(txt).map(c => NM.el('span', { text: c, style: { display: 'inline-block', whiteSpace: 'pre' } }, e));
    },
    lines(e) {
      const words = NM.split.words(e), lines = [];
      let top = null, cur = null;
      words.forEach(w => { const y = w.offsetTop; if (top === null || Math.abs(y - top) > 2) { cur = []; lines.push(cur); top = y; } cur.push(w); });
      return lines;
    },
  };

  // ── timeline ─────────────────────────────────────────────────────────────────────────────────────────
  // track: { at, dur, ease, fill: 'both'|'forwards'|'none', fn(p, raw, local) }
  NM.timeline = function () {
    const tracks = [];
    const tl = {
      tracks, duration: 0, offset: 0,
      add(at, dur, fn, o) {
        o = o || {};
        const tr = { at: at + (this.offset || 0), dur: Math.max(dur, 1e-6), ease: E(o.ease), fill: o.fill || 'both', fn, order: tracks.length };
        tracks.push(tr); tl.duration = Math.max(tl.duration, tr.at + tr.dur);
        return tr.at + tr.dur - (this.offset || 0);
      },
      // a view of the same timeline shifted by `off` seconds (scenes, cells, presets)
      shift(off) { const v = Object.create(tl); v.offset = (this.offset || 0) + off; return v; },
      // call fn(t) every frame (for things that are easier to compute directly, e.g. drifts)
      every(fn, from, to) { tracks.push({ at: (from || 0) + (this.offset || 0), dur: (to === undefined ? 1e9 : to - (from || 0)), ease: NM.ease.linear, fill: 'both', every: true, fn, order: tracks.length }); },
      seek(t) {
        tracks.sort((a, b) => a.at - b.at || a.order - b.order);
        for (const tr of tracks) {
          if (tr.every) { tr.fn(t - tr.at, t); continue; }
          const local = t - tr.at, raw = local / tr.dur;
          if (raw < 0) { if (tr.fill === 'both') tr.fn(0, 0, local); continue; }
          if (raw > 1) { if (tr.fill !== 'none') tr.fn(1, 1, local); continue; }
          tr.fn(tr.ease(raw), raw, local);
        }
      },
    };
    return tl;
  };
  // staggered sequence: items[i] starts at at + i*gap
  NM.seq = function (tl, items, at, gap, dur, fn, o) { items.forEach((it, i) => tl.add(at + i * gap, dur, (p, r, l) => fn(it, p, i, r, l), o)); return at + (items.length - 1) * gap + dur; };

  // ── presets registry ─────────────────────────────────────────────────────────────────────────────────
  // NM.def(name, { family, entries: ['TY01'], variants: ['rise', ...], make(target, o, tl, at) → end time, demo(stage, variant, tl) → duration })
  NM.presets = {};
  NM.def = function (name, spec) { spec.name = name; NM.presets[name] = spec; return spec; };
  NM.run = function (name, target, o, tl, at) {
    const p = NM.presets[name]; if (!p) throw new Error('nusuk-motion: no preset "' + name + '"');
    return p.make(target, Object.assign({}, p.defaults || {}, o || {}), tl, at || 0);
  };
  NM.byEntry = function (id) { for (const k in NM.presets) if ((NM.presets[k].entries || []).indexOf(id) >= 0) return NM.presets[k]; return null; };

  // transitions between scenes: fn(outgoing, incoming, p, ctx)
  NM.transitions = {
    cut(a, b, p) { a.style.opacity = p < 1 ? 1 : 0; b.style.opacity = p > 0 ? 1 : 0; },
    fade(a, b, p) { a.style.opacity = 1 - p; b.style.opacity = p; },
    blur(a, b, p) { a.style.opacity = 1 - p; a.style.filter = 'blur(' + (p * 24) + 'px)'; b.style.opacity = p; b.style.filter = 'blur(' + ((1 - p) * 24) + 'px)'; },
    shrink(a, b, p) { a.style.transform = 'scale(' + lerp(1, 0.6, NM.ease.in(p)) + ')'; a.style.opacity = 1 - NM.range(p, 0.5, 1); b.style.opacity = NM.range(p, 0.4, 1); },
    whip(a, b, p, c) { const x = c.w * 1.1, e = NM.ease.inOut(p); a.style.transform = 'translateX(' + (-x * e) + 'px)'; a.style.filter = 'blur(' + (Math.sin(Math.PI * p) * 30) + 'px)'; b.style.opacity = 1; b.style.transform = 'translateX(' + (x * (1 - e)) + 'px)'; b.style.filter = 'blur(' + (Math.sin(Math.PI * p) * 30) + 'px)'; },
    push(a, b, p, c) { const e = NM.ease.inOut(p); a.style.transform = 'translateY(' + (-c.h * e) + 'px)'; b.style.opacity = 1; b.style.transform = 'translateY(' + (c.h * (1 - e)) + 'px)'; },
  };

  // ── stage ────────────────────────────────────────────────────────────────────────────────────────────
  const Q = new URLSearchParams(g.location ? g.location.search : '');
  NM.renderMode = Q.get('render') === '1';
  // a viewer who asked for less motion gets end states in the preview (M10); films render as authored
  NM.reduce = !NM.renderMode && !!(g.matchMedia && g.matchMedia('(prefers-reduced-motion: reduce)').matches);
  // camera: show rect r (in cam pixels) full-frame on a W×H stage
  NM.view = function (cam, W, H, r) { const s = W / r.w; cam.style.transformOrigin = '0 0'; cam.style.transform = 'translate(' + (-r.x * s).toFixed(2) + 'px,' + (-r.y * s).toFixed(2) + 'px) scale(' + s.toFixed(4) + ')'; };
  NM.rect = (W, H, fx, fy, S) => ({ w: W / S, h: H / S, x: fx - W / S / 2, y: fy - H / S / 2 });
  // zoom-correct interpolation: size moves in log space, centre linearly
  NM.lerpRect = function (a, b, p) { const w = Math.exp(lerp(Math.log(a.w), Math.log(b.w), p)), h = w * (a.h / a.w), cx = lerp(a.x + a.w / 2, b.x + b.w / 2, p), cy = lerp(a.y + a.h / 2, b.y + b.h / 2, p); return { x: cx - w / 2, y: cy - h / 2, w, h }; };
  NM.stage = function (root, format, o) {
    o = o || {};
    const wh = NM.formats[format] || NM.formats['16x9'], w = o.w || wh[0], h = o.h || wh[1];
    const st = NM.el('div', { class: 'nm-stage', style: { position: 'relative', width: w + 'px', height: h + 'px', overflow: 'hidden', background: o.bg || NM.tok.white, fontFamily: NM.tok.font, transformOrigin: '0 0' } }, root);
    if (!NM.renderMode && o.fit !== false) {
      const fit = () => { const s = Math.min((g.innerWidth - 32) / w, (g.innerHeight - 96) / h, 1); st.style.transform = 'scale(' + s + ')'; st.parentNode.style.width = (w * s) + 'px'; st.parentNode.style.height = (h * s) + 'px'; };
      fit(); g.addEventListener('resize', fit);
    }
    const cam = NM.box(st, { transformOrigin: '50% 50%' });
    return { el: st, cam, w, h, format };
  };

  // ── captions (burned in; Arabic first) ───────────────────────────────────────────────────────────────
  NM.captions = function (stage, list, tl, o) {
    o = o || {};
    const bar = NM.el('div', { class: 'nm-captions', style: { position: 'absolute', left: '8%', right: '8%', bottom: (o.bottom || stage.h * 0.075) + 'px', display: 'flex', justifyContent: 'center', pointerEvents: 'none', zIndex: 50 } }, stage.el);
    (list || []).forEach(c => {
      const t = c.text || c.ar || c.en;
      const e = NM.el('div', { text: t, dir: NM.isRTL(t) ? 'rtl' : 'ltr', style: { position: 'absolute', bottom: 0, maxWidth: '100%', padding: '10px 22px', borderRadius: '14px', background: o.scrim || 'rgba(7,8,8,0.62)', color: '#fff', fontFamily: NM.tok.font, fontWeight: 400, fontSize: Math.round(stage.h * (stage.w > stage.h ? 0.034 : 0.024)) + 'px', lineHeight: 1.4, textAlign: 'center', opacity: 0 } }, bar);
      tl.add(c.at, 0.2, p => { e.style.opacity = p; }, { ease: 'out' });
      tl.add(c.at + c.dur - 0.2, 0.2, p => { e.style.opacity = 1 - p; }, { ease: 'in', fill: 'forwards' });
    });
    return bar;
  };

  // ── React mounting for real DL components (synchronous, so frame 0 already has them) ─────────────────
  NM.mount = function (el, Comp, props, children) {
    if (!g.React || !g.ReactDOM) throw new Error('nusuk-motion: the DL library (React + bundle) is not loaded');
    const C = typeof Comp === 'string' ? (g.NDL && g.NDL[Comp]) : Comp;
    if (!C) throw new Error('nusuk-motion: no DL component "' + Comp + '"');
    const r = g.ReactDOM.createRoot(el);
    g.ReactDOM.flushSync(() => r.render(g.React.createElement(C, props || {}, children)));
    return el;
  };
  NM.h = function () { return g.React.createElement.apply(g.React, arguments); };

  // ── film: scenes in order, transitions between them, captions on top ────────────────────────────────
  // NM.film({ format, fps, bg, theme, scenes: [{ dur, build(layer, tl, ctx), transition: { type, dur } }], captions, root })
  NM.film = function (spec) {
    const root = spec.root || document.getElementById('nm') || document.body;
    const stage = NM.stage(root, Q.get('format') || spec.format || '16x9', { bg: spec.bg });
    const tl = NM.timeline();
    let t = 0;
    const layers = [];
    // transition overlays (flood orbs etc.) are hidden unless a transition is drawing them this frame
    tl.every(() => { stage.el.querySelectorAll('.nm-tr').forEach(e => { e.style.visibility = 'hidden'; }); });
    spec.scenes.forEach((sc, i) => {
      const layer = NM.box(stage.cam, { opacity: 0, background: sc.bg || 'transparent' });
      layer.dataset.scene = sc.name || ('scene ' + (i + 1));
      const ctx = { w: stage.w, h: stage.h, format: stage.format, at: t, dur: sc.dur, stage, index: i, film: spec };
      sc.build(layer, tl.shift(t), ctx);
      layers.push({ layer, at: t, dur: sc.dur, tr: sc.transition || spec.transition || { type: 'cut', dur: 0 } });
      t += sc.dur;
    });
    layers.forEach((L, i) => {
      const next = layers[i + 1];
      tl.every((lt, abs) => {
        const inScene = abs >= L.at && abs < L.at + L.dur;
        const trIn = i > 0 ? layers[i - 1].tr : null, inTr = trIn && trIn.dur > 0 && abs >= L.at - trIn.dur && abs < L.at;
        const trOut = next && L.tr.dur > 0 && abs >= next.at - L.tr.dur && abs < next.at;
        const reset = st => { st.transform = ''; st.filter = ''; st.clipPath = ''; st.webkitMaskImage = ''; st.maskImage = ''; st.zIndex = ''; };
        if (!inScene && !inTr) { const st = L.layer.style; st.opacity = 0; st.visibility = 'hidden'; reset(st); return; }   // a hidden layer keeps no transition state
        L.layer.style.visibility = 'visible';
        if (!trOut && !inTr) { const st = L.layer.style; st.opacity = 1; reset(st); }
        if (trOut) { const p = (abs - (next.at - L.tr.dur)) / L.tr.dur; next.layer.style.visibility = 'visible'; (NM.transitions[L.tr.type] || NM.transitions.fade)(L.layer, next.layer, clamp(p), stage, L.tr); }
      });
    });
    if (spec.captions) NM.captions(stage, spec.captions, tl, spec.captionStyle);
    tl.duration = Math.max(tl.duration, t);
    return NM.expose(tl, stage, spec);
  };

  // ── grid reel: cells play their own scenes and cut on a staggered schedule ──────────────────────────
  // NM.grid({ format, layout: '2x2'|'2x3'|'3x2'|'3x3', gutter, gutterColor, duration, dir: 'rtl'|'ltr', cells: [{ scenes: [{ dur, build }], offset, bg }], outro })
  NM.grid = function (spec) {
    const root = spec.root || document.getElementById('nm') || document.body;
    const stage = NM.stage(root, Q.get('format') || spec.format || '16x9', { bg: spec.gutterColor || NM.tok.ink });
    const m = /(\d)x(\d)/.exec(spec.layout || '2x2'), cols = +m[1], rows = +m[2];
    const gap = spec.gutter || 0, cw = (stage.w - gap * (cols - 1)) / cols, ch = (stage.h - gap * (rows - 1)) / rows;
    const tl = NM.timeline(), D = spec.duration || 12;
    spec.cells.slice(0, cols * rows).forEach((cell, i) => {
      const col = spec.dir === 'ltr' ? i % cols : cols - 1 - (i % cols);   // Arabic films read from the top right
      const cx = col * (cw + gap), cy = Math.floor(i / cols) * (ch + gap);
      const box = NM.el('div', { style: { position: 'absolute', left: cx + 'px', top: cy + 'px', width: cw + 'px', height: ch + 'px', overflow: 'hidden', background: cell.bg || NM.tok.white } }, stage.cam);
      // a cell loops its scenes; the offset staggers its cuts against the others
      let t = -(cell.offset !== undefined ? cell.offset : (i * 0.37) % 1.3), k = 0;
      const sc = cell.scenes;
      while (t < D) {
        const s = sc[k % sc.length], layer = NM.box(box, { visibility: 'hidden', background: s.bg || 'transparent' });
        const at = t, dur = s.dur;
        s.build(layer, tl.shift(at), { w: cw, h: ch, cell: i, at, dur, stage });
        tl.every((lt, abs) => { const on = abs >= Math.max(at, 0) && abs < at + dur; layer.style.visibility = on ? 'visible' : 'hidden'; });
        t += dur; k++;
      }
    });
    tl.duration = D;
    // optional full-frame outro after the grid (an end card): { dur, bg, build(layer, tl, ctx), fade }
    if (spec.outro) {
      const o = spec.outro, layer = NM.box(stage.cam, { background: o.bg || NM.tok.white, opacity: 0, zIndex: 30 }), f = o.fade === undefined ? 0.4 : o.fade;
      o.build(layer, tl.shift(D), { w: stage.w, h: stage.h, at: D, dur: o.dur, stage });
      tl.add(D - f, f, p => { layer.style.opacity = p; }, { ease: 'inOut' });
      tl.duration = D + o.dur;
    }
    return NM.expose(tl, stage, spec);
  };

  // ── what the renderer and the preview drive ──────────────────────────────────────────────────────────
  NM.fontsReady = function () {
    const f = '"IBM Plex Sans Arabic"';
    const loads = [300, 400].map(w => document.fonts.load(w + ' 40px ' + f, 'نسك Nusuk'));
    return Promise.all(loads).then(() => document.fonts.ready).then(() => [300, 400].every(w => document.fonts.check(w + ' 40px ' + f, 'نسك')));
  };
  NM.expose = function (tl, stage, spec) {
    const fps = +(Q.get('fps') || spec.fps || 30);
    if (!document.getElementById('nm-freeze')) NM.el('style', { id: 'nm-freeze', text: '.nm-stage *, .nm-stage *::before, .nm-stage *::after { transition: none !important; animation: none !important; caret-color: transparent; }' }, document.head);
    const api = {
      duration: tl.duration, fps, format: stage.format, w: stage.w, h: stage.h, tl, stage,
      seek(t) { tl.seek(Math.max(0, Math.min(t, tl.duration))); return t; },
      check() { return NM.fontsReady().then(ok => ({ fonts: ok, library: !!(g.NDL && g.React) || spec.library === false, duration: tl.duration })); },
    };
    api.ready = api.check().then(r => { api.seek(0); return r; });
    g.__nm = api;
    if (!NM.renderMode && spec.player !== false) NM.player(api);
    return api;
  };

  // preview player: plays in real time; space = play/pause, ←/→ = 1/fps step, shift+←/→ = 1 s
  NM.player = function (api) {
    let playing = true, t0 = performance.now(), base = 0, cur = 0;
    const bar = NM.el('div', { style: { position: 'fixed', left: '16px', right: '16px', bottom: '12px', display: 'flex', gap: '12px', alignItems: 'center', font: '13px ' + NM.tok.font, color: '#555' } }, document.body);
    const btn = NM.el('button', { text: 'Pause', style: { font: 'inherit', padding: '6px 12px', borderRadius: '8px', border: '1px solid #ccc', background: '#fff', cursor: 'pointer' } }, bar);
    const rng = NM.el('input', { type: 'range', min: 0, max: 1000, value: 0, style: { flex: 1 }, 'aria-label': 'Scrub' }, bar);
    const lab = NM.el('span', { text: '0.00 s', style: { minWidth: '9ch', textAlign: 'right', fontVariantNumeric: 'tabular-nums' } }, bar);
    const set = t => { cur = t; api.seek(t); rng.value = Math.round(t / api.duration * 1000); lab.textContent = t.toFixed(2) + ' s'; };
    const toggle = () => { playing = !playing; btn.textContent = playing ? 'Pause' : 'Play'; base = cur; t0 = performance.now(); };
    btn.onclick = toggle;
    rng.oninput = () => { playing = false; btn.textContent = 'Play'; set(rng.value / 1000 * api.duration); };
    g.addEventListener('keydown', e => {
      if (e.code === 'Space') { e.preventDefault(); toggle(); }
      if (e.code === 'ArrowRight' || e.code === 'ArrowLeft') { playing = false; btn.textContent = 'Play'; set(clamp(cur + (e.code === 'ArrowRight' ? 1 : -1) * (e.shiftKey ? 1 : 1 / api.fps), 0, api.duration)); }
    });
    const reduce = g.matchMedia && g.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { playing = false; btn.textContent = 'Play'; }
    api.ready.then(() => {
      (function loop(now) {
        if (playing) set(((base + (now - t0) / 1000) % api.duration));
        requestAnimationFrame(loop);
      })(performance.now());
    });
  };
})(typeof window !== 'undefined' ? window : globalThis);
