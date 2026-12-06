/* nusuk-motion · transitions, brand moments and grids (TR01–TR06, TR09, BR01–BR05, GR01–GR04).
   Scene transitions for NM.film live in NM.transitions: fn(outgoing, incoming, p 0..1 linear, stage, options).
   TR07 crosshair is `connector` (type.js); TR08 staircase is `stair` (data.js) and NM.transitions.stair. */
(function (NM) {
  'use strict';
  const T = NM.tok, U = NM.ui, TR = NM.transitions, px = v => Math.round(v) + 'px', E = NM.ease;
  const overlay = (c, cls) => { const host = c.el || c; let o = host.querySelector(':scope > .' + cls); if (!o) o = NM.el('div', { class: 'nm-tr ' + cls, style: { position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 45, overflow: 'hidden' } }, host); o.style.visibility = 'visible'; return o; };

  // ── scene transitions ────────────────────────────────────────────────────────────────────────────────
  TR.blurScale = (a, b, p) => { const e = E.inOut(p); a.style.opacity = 1 - e; a.style.filter = 'blur(' + (e * 22).toFixed(1) + 'px)'; a.style.transform = 'scale(' + (1 + 0.08 * e).toFixed(4) + ')'; b.style.opacity = e; b.style.filter = 'blur(' + ((1 - e) * 22).toFixed(1) + 'px)'; b.style.transform = 'scale(' + (0.94 + 0.06 * e).toFixed(4) + ')'; };
  TR.shrinkPoint = (a, b, p, c, o) => { o = o || {}; const e = E.in(p); a.style.transformOrigin = ((o.x === undefined ? 0.5 : o.x) * 100) + '% ' + ((o.y === undefined ? 0.5 : o.y) * 100) + '%'; a.style.transform = 'scale(' + Math.max(0.001, 1 - e).toFixed(4) + ')'; a.style.opacity = 1 - NM.range(p, 0.8, 1); b.style.opacity = NM.range(p, 0.45, 1); };
  TR.whipDir = (a, b, p, c, o) => { const d = (o && o.dir) || 'left', ax = d === 'left' ? -1 : d === 'right' ? 1 : 0, ay = d === 'up' ? -1 : d === 'down' ? 1 : 0, e = E.inOut(p), bl = (Math.sin(Math.PI * p) * 30).toFixed(1); a.style.transform = 'translate(' + (ax * c.w * 1.1 * e).toFixed(1) + 'px,' + (ay * c.h * 1.1 * e).toFixed(1) + 'px)'; b.style.opacity = 1; b.style.transform = 'translate(' + (-ax * c.w * 1.1 * (1 - e)).toFixed(1) + 'px,' + (-ay * c.h * 1.1 * (1 - e)).toFixed(1) + 'px)'; a.style.filter = b.style.filter = 'blur(' + bl + 'px)'; };
  // staircase reveal: columns rise one after another from the reading side (DA08 / TR08)
  TR.stair = (a, b, p, c, o) => {
    o = o || {}; const n = o.n || 8, down = o.dir === 'down', rtl = o.rtl !== false, g = 0.4 / (n - 1), W = c.w, H = c.h, pts = [];
    pts.push(down ? '0px 0px' : '0px ' + H + 'px');
    for (let k = 0; k < n; k++) { const idx = rtl ? n - 1 - k : k, q = E.out(NM.clamp((p - idx * g) / (1 - (n - 1) * g))), h = H * q, y = down ? h : H - h, x0 = W * k / n, x1 = W * (k + 1) / n; pts.push(x0.toFixed(1) + 'px ' + y.toFixed(1) + 'px', x1.toFixed(1) + 'px ' + y.toFixed(1) + 'px'); }
    pts.push(down ? W + 'px 0px' : W + 'px ' + H + 'px');
    b.style.opacity = 1; b.style.clipPath = p >= 1 ? '' : 'polygon(' + pts.join(',') + ')';
  };
  // arch-shaped mask opening onto the next scene (NU11)
  TR.arch = (a, b, p, c, o) => {
    const W = c.w, H = c.h, e = E.out(p), close = o && o.close;
    const k = close ? 1 - e : e, width = W * 1.5 * k, r = width / 2, top = H - H * 2.2 * k, cx = W / 2, cy = top + r;
    const d = 'M' + (cx - r).toFixed(1) + ' ' + (H + 2) + ' L' + (cx - r).toFixed(1) + ' ' + cy.toFixed(1) + ' A' + r.toFixed(1) + ' ' + r.toFixed(1) + ' 0 0 1 ' + (cx + r).toFixed(1) + ' ' + cy.toFixed(1) + ' L' + (cx + r).toFixed(1) + ' ' + (H + 2) + ' Z';
    const target = close ? a : b, other = close ? b : a;
    other.style.opacity = 1; target.style.opacity = 1; target.style.clipPath = (!close && p >= 1) ? '' : "path('" + d + "')";
    if (close) { target.style.zIndex = 2; other.style.zIndex = 1; }
  };
  // watercolour bloom: a soft, uneven wash spreads from a point (NU07)
  TR.bloom = (a, b, p, c, o) => {
    o = o || {}; const W = c.w, H = c.h, e = E.inOut(p), x = (o.x === undefined ? 0.5 : o.x), y = (o.y === undefined ? 0.5 : o.y), R = Math.hypot(W, H) * 1.05, feather = R * 0.14 * (1 - e) + 2;
    const blobs = [[0, 0, 1], [0.08, -0.06, 0.82], [-0.07, 0.05, 0.88], [0.04, 0.09, 0.76], [-0.05, -0.08, 0.7]];
    const m = blobs.map((bl, i) => { const r = Math.max(0.1, R * e * bl[2] * (0.9 + 0.1 * Math.sin(i * 2.1 + e * 3))); return 'radial-gradient(circle at ' + ((x + bl[0] * e) * 100).toFixed(2) + '% ' + ((y + bl[1] * e) * 100).toFixed(2) + '%, #000 ' + r.toFixed(1) + 'px, transparent ' + (r + feather).toFixed(1) + 'px)'; }).join(',');
    b.style.opacity = 1; b.style.webkitMaskImage = b.style.maskImage = p >= 1 ? '' : m;
  };
  // orb flood: an orb grows until its colour floods the frame, then gives way to the next scene (TR02)
  TR.flood = (a, b, p, c, o) => {
    o = o || {}; const ov = overlay(c, 'nm-tr-flood'), cols = o.colors || [o.color || T.gold], W = c.w, H = c.h;
    while (ov.children.length < cols.length) NM.el('div', { style: { position: 'absolute', borderRadius: '50%' } }, ov);
    const pts = o.points || [[0.5, 0.62], [0.25, 0.3]];
    cols.forEach((col, i) => {
      const orb = ov.children[i], q = NM.clamp((p - i * 0.1) / 0.62), r = Math.hypot(W, H) * E.in(q) * 1.02 + (q > 0 ? 6 : 0), pt = pts[i % pts.length];
      Object.assign(orb.style, { left: (pt[0] * W - r) + 'px', top: (pt[1] * H - r) + 'px', width: 2 * r + 'px', height: 2 * r + 'px', background: 'radial-gradient(circle,' + col + ' 62%,' + NM.rgba(col, 0) + ' 72%)', filter: 'blur(' + (q < 1 ? 6 : 0) + 'px)', opacity: 1 - NM.range(p, 0.72, 1) });
    });
    a.style.opacity = p < 0.62 ? 1 : 0; b.style.opacity = p >= 0.62 ? 1 : 0;
  };

  // demo helpers
  NM.demoPair = function (cell, aStr, bStr, o) {
    o = o || {}; const H = cell.clientHeight;
    const a = NM.box(cell, { background: o.aBg || T.screen }), b = NM.box(cell, { background: o.bBg || T.ink, opacity: 0 });
    NM.text(NM.center(a), aStr, { fontSize: px(H * 0.13), color: o.aCol || T.ink, fontWeight: 400 });
    NM.text(NM.center(b), bStr, { fontSize: px(H * 0.13), color: o.bCol || '#fff', fontWeight: 400 });
    return [a, b];
  };
  NM.transition = function (name, pair, tl, at, dur, ctx, o) { tl.add(at, dur, p => TR[name](pair[0], pair[1], p, ctx, o || {}), { ease: 'linear' }); return at + dur; };
  const ctxOf = cell => ({ el: cell, w: cell.clientWidth, h: cell.clientHeight });

  // TR01 cut where a phrase ends (no music in Nusuk films; shots 1.5–3 s)
  NM.def('cut', {
    family: 'Transitions', entries: ['TR01'], variants: ['phrase'],
    defaults: { hold: 0.35 },
    make(shots, o, tl, at) {
      let t = at;
      shots.forEach((s, i) => {
        const start = t, end = NM.run('words', s.text, { mode: 'rise', gap: 0.1, dur: 0.3 }, tl, start + 0.1) + o.hold;
        tl.every((lt, abs) => { s.layer.style.visibility = abs >= start && (abs < end || i === shots.length - 1) ? 'visible' : 'hidden'; });
        t = end;
      });
      return t;
    },
    demo(cell, v, tl) {
      const H = cell.clientHeight, shots = [['احجز', T.screen, T.ink], ['موعدك', T.ink, '#fff'], ['بخطوة واحدة', T.gold, T.ink]].map(s => { const layer = NM.box(cell, { background: s[1], visibility: 'hidden' }); return { layer, text: NM.text(NM.center(layer), s[0], { fontSize: px(H * 0.16), color: s[2], fontWeight: 400 }) }; });
      NM.run('cut', shots, {}, tl, 0.1); return 3;
    },
  });

  // TR02 orb flood into the first feature
  NM.def('flood', {
    family: 'Transitions', entries: ['TR02'], variants: ['one-orb', 'two-orbs'],
    defaults: { mode: 'one-orb', dur: 0.9 },
    make(pair, o, tl, at) { return NM.transition('flood', pair, tl, at, o.dur, o.ctx, { colors: o.mode === 'two-orbs' ? [T.teal, T.gold] : [T.gold] }); },
    demo(cell, v, tl) { const pair = NM.demoPair(cell, 'نسك', 'الروضة الشريفة', { aBg: T.ink, aCol: '#fff', bBg: T.white, bCol: T.ink }); NM.run('flood', pair, { mode: v, ctx: ctxOf(cell) }, tl, 0.5); return 1.8; },
  });

  // TR03 an element becomes an orb that carries into the next scene (the AI mark between scenes)
  NM.def('morph', {
    family: 'Transitions', entries: ['TR03'], variants: ['button-orb', 'icon-orb'],
    defaults: { dur: 0.4, travel: 0.6, color: T.lilac },
    make(el, o, tl, at) {
      const host = el.parentNode, r0 = { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight }, d = o.size || Math.min(r0.w, r0.h) * 1.1, to = o.to || [host.clientWidth / 2, host.clientHeight / 2];
      const orb = NM.el('div', { style: { position: 'absolute', borderRadius: '50%', background: 'radial-gradient(circle at 40% 35%,' + NM.mix(o.color, '#ffffff', 0.5) + ',' + o.color + ' 60%,' + NM.rgba(o.color, 0.2) + ')', boxShadow: '0 0 30px ' + NM.rgba(o.color, 0.6), opacity: 0 } }, host);
      const place = (x, y, s) => Object.assign(orb.style, { left: (x - s / 2) + 'px', top: (y - s / 2) + 'px', width: s + 'px', height: s + 'px' });
      const cx = r0.x + r0.w / 2, cy = r0.y + r0.h / 2;
      tl.add(at, o.dur, p => { el.style.filter = 'blur(' + (p * 10).toFixed(1) + 'px)'; el.style.opacity = 1 - p; el.style.transform = 'scale(' + (1 - 0.3 * p).toFixed(3) + ')'; orb.style.opacity = p; place(cx, cy, NM.lerp(r0.h, d, p)); }, { ease: 'inOut' });
      tl.add(at + o.dur, o.travel, p => { place(NM.lerp(cx, to[0], p), NM.lerp(cy, to[1], p) - Math.sin(Math.PI * p) * 20, d * (1 + 0.4 * p)); }, { ease: 'inOut', fill: 'forwards' });
      if (o.next) tl.add(at + o.dur + o.travel * 0.6, 0.3, p => { o.next.style.opacity = p; }, { ease: 'out' });
      return at + o.dur + o.travel;
    },
    demo(cell, v, tl) {
      cell.style.background = T.screen; const H = cell.clientHeight, W = cell.clientWidth;
      const el = v === 'button-orb' ? U.btn(cell, 'اسأل نسك', { position: 'absolute', left: px(W * 0.3), top: px(H * 0.62), width: px(W * 0.4), boxSizing: 'border-box' }) : NM.el('div', { style: { position: 'absolute', left: px(W * 0.45), top: px(H * 0.4), width: px(H * 0.2), height: px(H * 0.2), borderRadius: px(H * 0.05), background: T.lilac } }, cell);
      const next = NM.text(NM.el('div', { style: { position: 'absolute', left: 0, right: 0, top: '18%', opacity: 0, display: 'flex', justifyContent: 'center' } }, cell), 'كيف أساعدك؟', { fontSize: px(H * 0.1) });
      NM.run('morph', el, { next: next.parentNode, to: [W * 0.5, H * 0.62] }, tl, 0.4); return 1.8;
    },
  });

  // TR04 icon morph: a glyph becomes a dot (or back) and ties two scenes with one shape
  const ngon = (pts, n) => { const per = [], L = []; let tot = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); L.push(l); tot += l; } for (let k = 0; k < n; k++) { let d = k / n * tot, i = 0; while (d > L[i]) { d -= L[i]; i++; } const a = pts[i], b = pts[(i + 1) % pts.length], q = d / L[i]; per.push([a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]); } return per; };
  NM.def('glyph', {
    family: 'Transitions', entries: ['TR04'], variants: ['glyph-dot', 'dot-glyph'],
    defaults: { mode: 'glyph-dot', dur: 0.3, n: 60, color: T.ink },
    make(svg, o, tl, at) {
      const W = svg.w, H = svg.h, cx = W / 2, cy = H / 2, s = H * 0.22, n = o.n;
      const tri = ngon([[cx - s * 0.6, cy - s * 0.75], [cx + s * 0.8, cy], [cx - s * 0.6, cy + s * 0.75]], n);
      const circ = []; for (let k = 0; k < n; k++) { const a = -Math.PI / 2 + k / n * Math.PI * 2 + Math.PI * 0.2; circ.push([cx + Math.cos(a) * s * 0.35, cy + Math.sin(a) * s * 0.35]); }
      const A = o.mode === 'glyph-dot' ? tri : circ, B = o.mode === 'glyph-dot' ? circ : tri;
      const path = NM.svg('path', { fill: o.color }, svg);
      tl.add(at, o.dur, p => { path.setAttribute('d', 'M' + A.map((q, i) => [(q[0] + (B[i][0] - q[0]) * p).toFixed(1), (q[1] + (B[i][1] - q[1]) * p).toFixed(1)].join(' ')).join('L') + 'Z'); }, { ease: 'inOut' });
      return at + o.dur;
    },
    demo(cell, v, tl) { cell.style.background = T.white; const svg = NM.svgIn(cell); NM.run('glyph', svg, { mode: v }, tl, 0.5); return 1.2; },
  });

  // TR05 match cut: an object (or a colour) carries across the cut
  NM.def('match', {
    family: 'Transitions', entries: ['TR05'], variants: ['object', 'colour'],
    defaults: { mode: 'object' },
    make(parts, o, tl, at) {
      const { a, b, build } = parts;
      tl.every((lt, abs) => { a.style.visibility = abs < at ? 'visible' : 'hidden'; b.style.visibility = abs >= at ? 'visible' : 'hidden'; });
      return build ? build(tl, at) : at;
    },
    demo(cell, v, tl) {
      const H = cell.clientHeight, W = cell.clientWidth, a = NM.box(cell, { background: T.screen }), b = NM.box(cell, { background: v === 'colour' ? T.teal : T.white, visibility: 'hidden' });
      if (v === 'object') {
        const mk = (host, s) => NM.el('div', { style: Object.assign({ position: 'absolute', left: '38%', top: '30%', width: '24%', height: '40%', borderRadius: '12px', background: T.teal }, s || {}) }, host);
        mk(a); NM.text(NM.el('div', { style: { position: 'absolute', left: 0, right: 0, top: '76%' } }, a), 'تصريحك', { fontSize: px(H * 0.08) });
        const card = mk(b), side = NM.el('div', { dir: 'rtl', style: { position: 'absolute', right: '8%', top: '30%', width: '40%', whiteSpace: 'nowrap', fontFamily: T.font, fontSize: px(H * 0.075), color: T.ink, opacity: 0 } }, b);
        NM.el('div', { text: 'الروضة الشريفة', style: { fontWeight: 400 } }, side); NM.el('div', { text: 'الخميس · 9:30', style: { color: T.ash } }, side);
        NM.run('match', { a, b, build: (tl, at) => { tl.add(at + 0.15, 0.4, p => { card.style.transform = 'translateX(' + (-W * 0.18 * p).toFixed(1) + 'px)'; side.style.opacity = p; }, { ease: 'inOut' }); return at + 0.55; } }, {}, tl, 1);
      } else {
        const blk = NM.el('div', { style: { position: 'absolute', left: '50%', top: '50%', width: '20px', height: '20px', margin: '-10px', borderRadius: '50%', background: T.teal } }, a);
        tl.add(0.3, 0.7, p => { const s = 1 + p * Math.hypot(W, H) / 10; blk.style.transform = 'scale(' + s.toFixed(2) + ')'; }, { ease: 'in' });
        NM.text(NM.center(b), 'القبلة', { fontSize: px(H * 0.13), color: '#fff' });
        NM.run('match', { a, b }, {}, tl, 1);
      }
      return 1.8;
    },
  });

  // TR06 blur crossfade (soft change of topic)
  NM.def('blurx', {
    family: 'Transitions', entries: ['TR06'], variants: ['blur', 'blur-scale'],
    defaults: { mode: 'blur', dur: 0.4 },
    make(pair, o, tl, at) { return NM.transition(o.mode === 'blur' ? 'blur' : 'blurScale', pair, tl, at, o.dur, o.ctx); },
    demo(cell, v, tl) { const pair = NM.demoPair(cell, 'مواقيت الصلاة', 'القبلة', { bBg: T.deepBlue }); NM.run('blurx', pair, { mode: v, ctx: ctxOf(cell) }, tl, 0.6); return 1.4; },
  });

  // TR09 shrink away: end of a chapter
  NM.def('shrinkAway', {
    family: 'Transitions', entries: ['TR09'], variants: ['to-centre', 'to-point'],
    defaults: { mode: 'to-centre', dur: 0.5 },
    make(pair, o, tl, at) { return NM.transition(o.mode === 'to-centre' ? 'shrink' : 'shrinkPoint', pair, tl, at, o.dur, o.ctx, { x: 0.82, y: 0.2 }); },
    demo(cell, v, tl) { const pair = NM.demoPair(cell, 'حجزك جاهز', 'الفصل التالي', { aBg: T.white, bBg: T.ink }); NM.run('shrinkAway', pair, { mode: v, ctx: ctxOf(cell) }, tl, 0.5); return 1.3; },
  });

  // BR01 "Introducing" opener: one quiet phrase with rings or orbs, then the feature name
  NM.def('opener', {
    family: 'Brand', entries: ['BR01'], variants: ['rings', 'orbs'],
    defaults: { mode: 'rings', kicker: 'نقدّم لكم', name: 'عربات العمرة' },
    make(host, o, tl, at) {
      const H = host.clientHeight, S = Math.min(H, host.clientWidth), dark = o.dark !== false, col = dark ? '#fff' : T.ink;
      const k = NM.text(NM.center(host), o.kicker, { fontSize: px(S * (o.kickerSize || 0.075)), color: NM.rgba(col, 0.7), fontWeight: 300, opacity: 0 });
      const nm = NM.text(NM.center(host), o.name, { fontSize: px(S * (o.nameSize || 0.15)), color: col, fontWeight: 400 });
      if (o.mode === 'rings') NM.run('rings', NM.box(host), { mode: 'ripple', color: T.gold, n: 2, every: 0.5, dur: 1.4 }, tl, at);
      else { const orbs = [[T.gold, '-25%', '-30%'], [T.teal, '55%', '35%']].map(c => NM.el('div', { style: { position: 'absolute', left: c[1], top: c[2], width: px(S * 1.1), height: px(S * 1.1), borderRadius: '50%', background: 'radial-gradient(closest-side,' + NM.rgba(c[0], 0.5) + ',transparent)', opacity: 0 } }, host)); NM.run('orbs', orbs, { dur: 3 }, tl, at); }
      tl.add(at + 0.2, 0.4, p => { k.style.opacity = p; }, { ease: 'out' });
      tl.add(at + 1.1, 0.3, p => { k.style.opacity = 1 - p; }, { ease: 'in', fill: 'forwards' });
      NM.run('words', nm, { mode: 'blur', gap: 0.1, dur: 0.4 }, tl, at + 1.35);
      return at + 2.2;
    },
    demo(cell, v, tl) { cell.style.background = T.ink; NM.run('opener', cell, { mode: v }, tl, 0.2); return 2.8; },
  });

  // BR02 logo end card: the logo fades in, or a mask reveals it from the reading side, or a pattern frames it.
  // The mark itself never moves in parts, rotates, stretches or sits in a box (DESIGN.md › Logo).
  NM.def('endcard', {
    family: 'Brand', entries: ['BR02'], variants: ['hold', 'reveal', 'frame'],
    defaults: { mode: 'hold', tone: 'ink', dur: 0.5, line: '' },
    make(host, o, tl, at) {
      const H = host.clientHeight, W = host.clientWidth, S = Math.min(W, H), lw = o.width || Math.max(70, Math.min(W * 0.36, H * 0.6)), c = NM.center(host);
      const img = NM.el('img', { src: o.src || NM.logo(o.tone), alt: 'نسك', style: { width: px(lw), height: 'auto', opacity: 0 } }, c);
      if (o.mode === 'reveal') tl.add(at, 0.7, p => { img.style.opacity = 1; img.style.clipPath = 'inset(0 0 0 ' + ((1 - p) * 100).toFixed(1) + '%)'; }, { ease: 'out' });   // from the right
      else tl.add(at, o.dur, p => { img.style.opacity = p; }, { ease: 'out' });
      if (o.mode === 'frame') { const svg = NM.svgIn(host); NM.run('girih', svg, { mode: 'assemble', inner: lw * 0.85, outer: lw * 1.6 }, tl, at + 0.1); }   // the pattern keeps the logo's clear space
      if (o.line) { const l = NM.text(c, o.line, { fontSize: px(S * 0.06), color: o.tone === 'white' ? NM.rgba('#ffffff', 0.75) : T.ash, marginTop: px(S * 0.05), opacity: 0 }); tl.add(at + 0.4, 0.4, p => { l.style.opacity = p; }, { ease: 'out' }); }
      return at + 1.5;
    },
    demo(cell, v, tl) { cell.style.background = v === 'frame' ? T.ink : T.white; NM.run('endcard', cell, { mode: v, tone: v === 'frame' ? 'gold' : 'ink', line: v === 'hold' ? 'nusuk.sa' : '' }, tl, 0.3); return 2; },
  });

  // BR03 HUD frame: corner brackets (and marks) close on one control or number
  NM.def('hud', {
    family: 'Brand', entries: ['BR03'], variants: ['brackets', 'marks'],
    defaults: { mode: 'brackets', dur: 0.3, color: T.illumination, pad: 14 },
    make(target, o, tl, at) {
      const host = target.parentNode, r = { x: target.offsetLeft - o.pad, y: target.offsetTop - o.pad, w: target.offsetWidth + 2 * o.pad, h: target.offsetHeight + 2 * o.pad }, L = Math.min(r.w, r.h) * 0.22, br = [];
      [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(c => br.push(NM.el('div', { style: { position: 'absolute', width: px(L), height: px(L), borderColor: o.color, borderStyle: 'solid', borderWidth: (c[1] ? 0 : 2) + 'px ' + (c[0] ? 2 : 0) + 'px ' + (c[1] ? 2 : 0) + 'px ' + (c[0] ? 0 : 2) + 'px', opacity: 0 } }, host)));
      tl.add(at, o.dur, p => { const g = (1 - p) * 18; [[0, 0], [1, 0], [0, 1], [1, 1]].forEach((c, i) => { br[i].style.left = px(r.x + c[0] * (r.w - L) + (c[0] ? g : -g)); br[i].style.top = px(r.y + c[1] * (r.h - L) + (c[1] ? g : -g)); br[i].style.opacity = p; }); }, { ease: 'out' });
      if (o.mode === 'marks') { const m = []; for (let i = 0; i < 4; i++) m.push(NM.el('div', { text: '+', style: { position: 'absolute', color: o.color, fontFamily: 'monospace', fontSize: '12px', opacity: 0, left: px(i % 2 ? r.x + r.w + 10 : r.x - 18), top: px(i < 2 ? r.y - 16 : r.y + r.h + 2) } }, host)); NM.seq(tl, m, at + o.dur, 0.06, 0.2, (e, p) => { e.style.opacity = p; }); }
      return at + o.dur + (o.mode === 'marks' ? 0.4 : 0);
    },
    demo(cell, v, tl) { cell.style.background = T.ink; const c = NM.center(cell), t = NM.text(c, '24°', { fontSize: px(cell.clientHeight * 0.22), color: '#fff', fontWeight: 300, position: 'relative' }); c.style.position = 'absolute'; NM.run('hud', t, { mode: v }, tl, 0.4); return 1.4; },
  });

  // BR04 macro inserts: fast cuts of close crops (the filmed version is the flagship's route b)
  NM.def('inserts', {
    family: 'Brand', entries: ['BR04'], variants: ['macro'],
    defaults: { cut: 0.28 },
    make(cam, o, tl, at) {
      const W = cam.clientWidth, H = cam.clientHeight, list = o.crops || [[0.3, 0.3, 3], [0.7, 0.55, 3.5], [0.5, 0.8, 2.6], [0.62, 0.2, 4]];
      list.forEach((c, i) => tl.add(at + i * o.cut, o.cut, p => { NM.view(cam, W, H, NM.rect(W, H, c[0] * W + p * 6, c[1] * H, c[2] * (1 + 0.04 * p))); }, { ease: 'linear', fill: i === list.length - 1 ? 'forwards' : 'none' }));
      tl.add(at + list.length * o.cut, 0.01, () => NM.view(cam, W, H, { x: 0, y: 0, w: W, h: H }), { fill: 'forwards' });
      return at + list.length * o.cut;
    },
    demo(cell, v, tl) { cell.style.background = T.screen; const cam = NM.box(cell), ph = U.phone(cam, { w: cell.clientHeight * 0.42 }), W = cell.clientWidth, H = cell.clientHeight, x0 = ph.offsetLeft / W, y0 = ph.offsetTop / H, pw = ph.offsetWidth / W, phh = ph.offsetHeight / H; NM.run('inserts', cam, { crops: [[x0 + pw * 0.5, y0 + phh * 0.28, 3.4], [x0 + pw * 0.4, y0 + phh * 0.55, 4.2], [x0 + pw * 0.5, y0 + phh * 0.9, 3.6], [x0 + pw * 0.7, y0 + phh * 0.12, 4.6]] }, tl, 0.3); return 1.8; },
  });

  // BR05 Nusuk's own widgets on a home screen (native OS controls stay native; never imitate them)
  NM.def('widgets', {
    family: 'Brand', entries: ['BR05'], variants: ['widgets'],
    defaults: { gap: 0.08, dur: 0.35 },
    make(tiles, o, tl, at) { return NM.seq(tl, tiles, at, o.gap, o.dur, (e, p) => { e.style.opacity = p; e.style.transform = 'scale(' + (0.9 + 0.1 * p).toFixed(3) + ')'; }, { ease: 'out' }); },
    demo(cell, v, tl) {
      cell.style.background = 'linear-gradient(160deg,' + T.deepBlue + ',' + T.teal + ')';
      const H = cell.clientHeight, g = NM.el('div', { dir: 'rtl', style: { position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', display: 'grid', gridTemplateColumns: 'repeat(2,' + px(H * 0.62) + ')', gap: px(H * 0.05) } }, cell);
      const items = [['الظهر', '12:08'], ['القبلة', '↖ 247°'], ['الروضة', 'الخميس 9:30'], ['خطواتك', '2 من 5']];
      const tiles = items.map(it => { const t = NM.el('div', { style: { height: px(H * 0.3), borderRadius: px(H * 0.06), background: NM.rgba('#ffffff', 0.22), backdropFilter: 'blur(12px)', border: '1px solid ' + NM.rgba('#ffffff', 0.3), color: '#fff', fontFamily: T.font, padding: px(H * 0.03) + ' ' + px(H * 0.05), boxSizing: 'border-box', opacity: 0 } }, g); NM.el('div', { text: it[0], style: { fontSize: px(H * 0.06), opacity: 0.8 } }, t); NM.el('div', { text: it[1], style: { fontSize: px(H * 0.085), fontWeight: 400 } }, t); return t; });
      NM.run('widgets', tiles, {}, tl, 0.3); return 1.4;
    },
  });

  // GR01–GR03 grid reels in miniature: cells cut on their own schedule, never all at once
  NM.def('gridReel', {
    family: 'Grids', entries: ['GR01', 'GR02', 'GR03'], variants: ['2x2', '2x2-hairline', '3x3', '2x3', '3x2'],
    defaults: { dur: 3 },
    make(host, o, tl, at) {
      const m = /(\d)x(\d)/.exec(o.layout), cols = +m[1], rows = +m[2], gap = o.hairline ? 2 : 0, W = host.clientWidth, H = host.clientHeight, cw = (W - gap * (cols - 1)) / cols, ch = (H - gap * (rows - 1)) / rows;
      const pal = [T.teal, T.gold, T.rose, T.deepBlue, T.green, T.lilac, T.terracotta, T.sand, T.ink], rnd = NM.rng(cols * 7 + rows);
      for (let i = 0; i < cols * rows; i++) {
        const box = NM.el('div', { style: { position: 'absolute', left: px((i % cols) * (cw + gap)), top: px(Math.floor(i / cols) * (ch + gap)), width: px(cw), height: px(ch), overflow: 'hidden' } }, host);
        let t = at - rnd() * 0.8, k = 0;
        while (t < at + o.dur) { const s = NM.box(box, { background: pal[(i * 3 + k) % pal.length], visibility: 'hidden' }), a = t, d = 0.6 + rnd() * 0.9; NM.text(NM.center(s), String(i + 1), { fontSize: px(ch * 0.3), color: '#fff', fontWeight: 300 }); tl.every((lt, abs) => { s.style.visibility = abs >= Math.max(a, at) && abs < a + d ? 'visible' : 'hidden'; }); t += d; k++; }
      }
      return at + o.dur;
    },
    demo(cell, v, tl) { cell.style.background = T.ink; NM.run('gridReel', cell, { layout: v.slice(0, 3), hairline: v.indexOf('hairline') > 0 }, tl, 0); return 3; },
  });

  // GR04 full-frame film formats with their safe areas (titles inside 90 %, captions in the lower band)
  NM.def('frames', {
    family: 'Grids', entries: ['GR04'], variants: ['16x9', '9x16', '1x1', '4x5'],
    defaults: { dur: 0.6 },
    make(frame, o, tl, at) { tl.add(at, o.dur, p => { frame.style.opacity = p; frame.style.transform = 'scale(' + (0.96 + 0.04 * p).toFixed(3) + ')'; }, { ease: 'out' }); return at + o.dur; },
    demo(cell, v, tl) {
      cell.style.background = T.screen; const H = cell.clientHeight, W = cell.clientWidth, wh = NM.formats[v], s = Math.min(W * 0.86 / wh[0], H * 0.82 / wh[1]), fw = wh[0] * s, fh = wh[1] * s;
      const f = NM.el('div', { style: { position: 'absolute', left: px((W - fw) / 2), top: px((H - fh) / 2), width: px(fw), height: px(fh), background: '#fff', border: '1px solid ' + T.mist, opacity: 0 } }, cell);
      NM.el('div', { style: { position: 'absolute', inset: '5%', border: '1px dashed ' + T.smoke } }, f);
      NM.el('div', { style: { position: 'absolute', left: '8%', right: '8%', bottom: '6%', height: '9%', background: NM.rgba(T.ink, 0.12), borderRadius: '4px' } }, f);
      NM.el('div', { text: v.replace('x', ':'), style: { position: 'absolute', left: 0, right: 0, top: '40%', textAlign: 'center', fontFamily: T.font, fontSize: px(Math.min(fw, fh) * 0.16), color: T.ink } }, f);
      NM.run('frames', f, {}, tl, 0.2); return 1;
    },
  });
})(window.NM);
