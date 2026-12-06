/* nusuk-motion · data (DA01–DA03, DA05–DA08, TR08, NU13). Western digits; no red/green alarm flashes (M4).
   DA04 (candles and ticks) is an avoid: trading cues. Its pins live on in `pins` (DA07). */
(function (NM) {
  'use strict';
  const T = NM.tok, px = v => Math.round(v) + 'px';

  // prepare a path for progressive drawing; returns its length
  function drawable(path) { const L = path.getTotalLength(); path.style.strokeDasharray = L + ' ' + L; path.style.strokeDashoffset = L; return L; }
  NM.drawable = drawable;
  // smooth path through points (Catmull-Rom as cubic Béziers)
  NM.curve = function (pts) {
    let d = 'M' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ' C' + c1.map(v => v.toFixed(1)).join(' ') + ' ' + c2.map(v => v.toFixed(1)).join(' ') + ' ' + p2.map(v => v.toFixed(1)).join(' ');
    }
    return d;
  };
  function gridLines(svg, n, col) { for (let i = 1; i < n; i++) NM.svg('line', { x1: 0, x2: svg.w, y1: svg.h * i / n, y2: svg.h * i / n, stroke: col || T.pearl, 'stroke-width': 1 }, svg); }
  function demoPath(svg, o) {
    const w = svg.w, h = svg.h, pts = (o && o.pts) || [[0.08, 0.78], [0.26, 0.62], [0.42, 0.68], [0.58, 0.42], [0.74, 0.48], [0.92, 0.2]];
    return NM.svg('path', { d: NM.curve(pts.map(p => [p[0] * w, p[1] * h])), fill: 'none', stroke: (o && o.color) || T.ink, 'stroke-width': (o && o.width) || 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
  }

  // DA01 line draw with a leading dot
  NM.def('line', {
    family: 'Data', entries: ['DA01'], variants: ['head', 'plain', 'sparkle'],
    defaults: { mode: 'head', dur: 1.8, width: 3, glow: T.illumination, sparkles: 5 },
    make(path, o, tl, at) {
      const svg = path.ownerSVGElement, L = drawable(path);
      let head = null;
      if (o.mode !== 'plain') head = NM.svg('circle', { r: o.width * 2, fill: o.glow, style: 'filter:drop-shadow(0 0 ' + (o.width * 2.5) + 'px ' + o.glow + ')' }, svg);
      tl.add(at, o.dur, p => {
        path.style.strokeDashoffset = L * (1 - p);
        if (head) { const pt = path.getPointAtLength(L * p); head.setAttribute('cx', pt.x); head.setAttribute('cy', pt.y); head.style.opacity = p > 0 ? 1 : 0; }
      }, { ease: 'inOut' });
      // sparkles trail the head (never on worship content)
      if (o.mode === 'sparkle') {
        const rnd = NM.rng(11);
        for (let i = 0; i < o.sparkles; i++) {
          const q = (i + 1) / (o.sparkles + 1), pt = path.getPointAtLength(L * q), r = o.width * (1.6 + rnd() * 1.4), dy = (rnd() < 0.5 ? -1 : 1) * o.width * (3 + rnd() * 3);
          const s = NM.svg('path', { d: NM.star4(0, 0, r), fill: o.glow, opacity: 0 }, svg);
          tl.add(at + o.dur * NM.inv('inOut', q), 0.5, p => { const k = Math.sin(Math.PI * p); s.setAttribute('opacity', k); s.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ',' + (pt.y + dy).toFixed(1) + ') rotate(' + (p * 45) + ') scale(' + (0.3 + 0.7 * k) + ')'); }, { ease: 'linear' });
        }
      }
      return at + o.dur;
    },
    demo(cell, v, tl) {
      cell.style.background = T.white; const svg = NM.svgIn(cell); gridLines(svg, 4);
      NM.run('line', demoPath(svg), { mode: v }, tl, 0.3); return 2.6;
    },
  });

  // DA02 Follower dashed line (planned vs actual). The id 'companion' is the reel's name for the line, not the Nusuk Companion
  NM.def('companion', {
    family: 'Data', entries: ['DA02'], variants: ['below', 'above'],
    defaults: { mode: 'below', dur: 1.8, gap: 0.08, lag: 0.15, dash: T.smoke },
    make(path, o, tl, at) {
      const svg = path.ownerSVGElement, off = (o.mode === 'above' ? -1 : 1) * o.gap * svg.h, id = 'nmk' + Math.random().toString(36).slice(2, 8);
      const g = NM.svg('g', { transform: 'translate(0,' + off.toFixed(1) + ')' }, svg);
      const mask = NM.svg('mask', { id, maskUnits: 'userSpaceOnUse', x: -20, y: -20 - Math.abs(off), width: svg.w + 40, height: svg.h + 40 + 2 * Math.abs(off) }, svg);
      const mp = NM.svg('path', { d: path.getAttribute('d'), fill: 'none', stroke: '#fff', 'stroke-width': 10, 'stroke-linecap': 'round' }, mask);
      NM.svg('path', { d: path.getAttribute('d'), fill: 'none', stroke: o.dash, 'stroke-width': 2, 'stroke-dasharray': '6 7', 'stroke-linecap': 'round', mask: 'url(#' + id + ')' }, g);
      const L = drawable(mp);
      NM.run('line', path, { mode: 'head', dur: o.dur }, tl, at);
      tl.add(at + o.lag, o.dur, p => { mp.style.strokeDashoffset = L * (1 - p); }, { ease: 'inOut' });
      return at + o.lag + o.dur;
    },
    demo(cell, v, tl) {
      cell.style.background = T.white; const svg = NM.svgIn(cell); gridLines(svg, 4);
      NM.run('companion', demoPath(svg), { mode: v }, tl, 0.3); return 2.7;
    },
  });

  // NU13 route draw on a map, distance and time counting beside it
  NM.def('route', {
    family: 'Data', entries: ['NU13'], variants: ['walk', 'cart'],
    defaults: { mode: 'walk', dur: 2.2, km: 1.2, min: 15 },
    make(path, o, tl, at) {
      const svg = path.ownerSVGElement, d = path.getAttribute('d'), id = 'nmr' + Math.random().toString(36).slice(2, 8);
      const walk = o.mode === 'walk', col = o.color || (walk ? T.ink : T.teal), wd = walk ? 4 : 6;
      path.setAttribute('stroke', 'none');
      const mask = NM.svg('mask', { id, maskUnits: 'userSpaceOnUse', x: -40, y: -40, width: svg.w + 80, height: svg.h + 80 }, svg);
      const mp = NM.svg('path', { d, fill: 'none', stroke: '#fff', 'stroke-width': 16, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, mask);
      NM.svg('path', Object.assign({ d, fill: 'none', stroke: col, 'stroke-width': wd, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', mask: 'url(#' + id + ')' }, walk ? { 'stroke-dasharray': '0.1 10' } : {}), svg);
      const L = drawable(mp), Lp = path.getTotalLength();
      const ring = NM.svg('circle', { r: 11, fill: NM.rgba(col, 0.16) }, svg), dot = NM.svg('circle', { r: 6, fill: col, stroke: '#fff', 'stroke-width': 2.5 }, svg);
      tl.add(at, o.dur, p => {
        mp.style.strokeDashoffset = L * (1 - p);
        const pt = path.getPointAtLength(Lp * p);
        [ring, dot].forEach(c => { c.setAttribute('cx', pt.x); c.setAttribute('cy', pt.y); });
      }, { ease: 'inOut' });
      tl.add(at + o.dur, 0.6, p => { ring.setAttribute('r', 11 + 10 * p); ring.setAttribute('opacity', 1 - p); }, { ease: 'out', fill: 'forwards' });   // one arrival ripple, no loop
      if (o.dist) NM.run('count', o.dist, { from: 0, to: o.km, decimals: 1, suffix: ' كم', dur: o.dur }, tl, at);
      if (o.time) NM.run('count', o.time, { from: 0, to: o.min, suffix: ' دقيقة', dur: o.dur }, tl, at);
      return at + o.dur + 0.6;
    },
    demo(cell, v, tl) {
      cell.style.background = '#eef0ee';
      const w = cell.clientWidth, h = cell.clientHeight, rnd = NM.rng(5);
      for (let i = 0; i < 9; i++) NM.el('div', { style: { position: 'absolute', left: px((i % 3) * w / 3 + 10 + rnd() * 12), top: px(Math.floor(i / 3) * h / 3 + 8 + rnd() * 8), width: px(w / 3 - 30), height: px(h / 3 - 22), borderRadius: '10px', background: '#e1e5e1' } }, cell);
      const svg = NM.svgIn(cell);
      const path = NM.svg('path', { d: 'M' + (w * 0.86) + ' ' + (h * 0.84) + ' L' + (w * 0.86) + ' ' + (h * 0.66) + ' L' + (w * 0.5) + ' ' + (h * 0.66) + ' L' + (w * 0.5) + ' ' + (h * 0.33) + ' L' + (w * 0.16) + ' ' + (h * 0.33) + ' L' + (w * 0.16) + ' ' + (h * 0.16), fill: 'none' }, svg);
      const pill = NM.el('div', { dir: 'rtl', style: { position: 'absolute', top: '8%', right: '4%', background: '#fff', borderRadius: '12px', padding: '6px 10px', boxShadow: '0 4px 14px rgba(7,8,8,0.1)', fontFamily: T.font, fontSize: px(h * 0.075), color: T.ink, display: 'flex', gap: '10px' } }, cell);
      const dist = NM.el('span', { text: '0.0 كم' }, pill), time = NM.el('span', { text: '0 دقيقة', style: { color: T.ash } }, pill);
      NM.run('route', path, { mode: v, dist, time, km: v === 'walk' ? 1.2 : 2.4, min: v === 'walk' ? 15 : 8 }, tl, 0.3); return 3.4;
    },
  });

  // DA03 bars grow in stagger (crowd by hour, capacity)
  NM.def('bars', {
    family: 'Data', entries: ['DA03'], variants: ['vertical', 'horizontal', 'centre'],
    defaults: { mode: 'vertical', gap: 0.06, dur: 0.4 },
    make(bars, o, tl, at) {
      const n = bars.length, order = bars.map((b, i) => i);
      if (o.mode === 'centre') order.sort((a, b) => Math.abs(a - (n - 1) / 2) - Math.abs(b - (n - 1) / 2) || a - b);
      const hz = o.mode === 'horizontal', rtl = o.rtl !== false;
      bars.forEach(b => { b.style.transformOrigin = hz ? (rtl ? 'right center' : 'left center') : 'center bottom'; });
      let end = at;
      order.forEach((i, k) => { const b = bars[i]; end = tl.add(at + k * o.gap, o.dur, p => { b.style.transform = (hz ? 'scaleX(' : 'scaleY(') + p + ')'; }, { ease: 'out' }); });
      return end;
    },
    demo(cell, v, tl) {
      cell.style.background = T.white;
      const w = cell.clientWidth, h = cell.clientHeight, hz = v === 'horizontal', bars = [];
      if (hz) {
        const rows = [['باب الملك عبدالعزيز', 0.82], ['باب الملك فهد', 0.56], ['باب السلام', 0.34], ['باب العمرة', 0.68]];
        const box = NM.el('div', { dir: 'rtl', style: { position: 'absolute', left: '8%', right: '8%', top: '14%', bottom: '14%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', fontFamily: T.font } }, cell);
        rows.forEach((r, i) => {
          const row = NM.el('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } }, box);
          NM.el('div', { text: r[0], style: { width: '42%', fontSize: px(h * 0.07), color: T.slate, whiteSpace: 'nowrap', overflow: 'hidden' } }, row);
          const track = NM.el('div', { style: { flex: 1, height: px(h * 0.07), borderRadius: '99px', background: T.ivory } }, row);
          bars.push(NM.el('div', { style: { width: (r[1] * 100) + '%', height: '100%', borderRadius: '99px', background: i === 0 ? T.illumination : T.ink } }, track));
        });
      } else {
        const vals = [0.22, 0.38, 0.62, 0.84, 0.7, 0.5, 0.34, 0.26], bw = w * 0.07;
        vals.forEach((val, i) => {
          const x = w * 0.12 + i * (w * 0.76) / (vals.length - 1) - bw / 2;
          bars.push(NM.el('div', { style: { position: 'absolute', left: px(x), bottom: px(h * 0.2), width: px(bw), height: px(val * h * 0.62), borderRadius: px(bw / 3) + ' ' + px(bw / 3) + ' 2px 2px', background: i === 3 ? T.illumination : T.ink } }, cell));
          NM.el('div', { text: String(6 + i * 2), style: { position: 'absolute', left: px(x - 6), width: px(bw + 12), bottom: px(h * 0.06), textAlign: 'center', fontFamily: T.font, fontSize: px(h * 0.065), color: T.ash } }, cell);
        });
      }
      NM.run('bars', bars, { mode: v }, tl, 0.3); return 1.8;
    },
  });

  // DA08 · TR08 staircase bars: rise in a diagonal stair and wipe the frame
  NM.def('stair', {
    family: 'Data', entries: ['DA08', 'TR08'], variants: ['up', 'down'],
    defaults: { mode: 'up', n: 8, gap: 0.04, dur: 0.3, hold: 0.08, colors: [T.gold, T.teal, T.deepBlue, T.rose, T.green, T.lilac, T.terracotta, T.sand] },
    make(host, o, tl, at) {
      const w = host.clientWidth, bw = w / o.n, up = o.mode === 'up', bars = [];
      for (let i = 0; i < o.n; i++) bars.push(NM.el('div', { style: { position: 'absolute', top: 0, bottom: 0, left: px(i * bw - 0.5), width: px(bw + 1), background: o.colors[i % o.colors.length], transform: 'scaleY(0)', zIndex: 40 } }, host));
      const outAt = at + (o.n - 1) * o.gap + o.dur + o.hold;
      bars.forEach((b, i) => {
        tl.add(at + i * o.gap, o.dur, p => { b.style.transformOrigin = up ? '50% 100%' : '50% 0'; b.style.transform = 'scaleY(' + p + ')'; }, { ease: 'out' });
        tl.add(outAt + i * o.gap, o.dur, p => { b.style.transformOrigin = up ? '50% 0' : '50% 100%'; b.style.transform = 'scaleY(' + (1 - p) + ')'; }, { ease: 'in', fill: 'forwards' });
      });
      if (o.swap) tl.add(outAt, 0.01, p => o.swap(p), { fill: 'both' });   // switch what is underneath while covered
      return outAt + (o.n - 1) * o.gap + o.dur;
    },
    demo(cell, v, tl) {
      cell.style.background = T.white;
      const a = NM.demoText(cell, 'الخطوة 1', { size: 0.16 }), host = NM.box(cell);
      NM.run('stair', host, { mode: v, swap: p => { a.textContent = p > 0 ? 'الخطوة 2' : 'الخطوة 1'; } }, tl, 0.3); return 1.8;
    },
  });

  // DA05 tooltip pop (+ its value counting)
  NM.def('tooltip', {
    family: 'Data', entries: ['DA05'], variants: ['pop', 'count'],
    defaults: { mode: 'pop', dur: 0.2, base: 'translate(-50%,-100%)' },
    make(tip, o, tl, at) {
      tip.style.transformOrigin = '50% 100%';
      tl.add(at, o.dur, p => { tip.style.opacity = p; tip.style.transform = o.base + ' scale(' + (0.9 + 0.1 * p) + ')'; }, { ease: 'out' });
      if (o.mode === 'count' && o.value) return NM.run('count', o.value, { from: o.from || 0, to: o.to, suffix: o.suffix || '', dur: 0.6 }, tl, at);
      return at + o.dur;
    },
    demo(cell, v, tl) {
      cell.style.background = T.white;
      const w = cell.clientWidth, h = cell.clientHeight, vals = [0.3, 0.46, 0.72, 0.5, 0.36], bw = w * 0.09;
      let anchor = null;
      vals.forEach((val, i) => { const x = w * 0.2 + i * w * 0.15 - bw / 2, bh = val * h * 0.55; NM.el('div', { style: { position: 'absolute', left: px(x), bottom: px(h * 0.12), width: px(bw), height: px(bh), borderRadius: '6px 6px 2px 2px', background: i === 2 ? T.ink : T.mist } }, cell); if (i === 2) anchor = [x + bw / 2, h * 0.88 - bh - 8]; });
      const tip = NM.el('div', { dir: 'rtl', style: { position: 'absolute', left: px(anchor[0]), top: px(anchor[1]), background: T.ink, color: '#fff', borderRadius: '10px', padding: '5px 10px', fontFamily: T.font, fontSize: px(h * 0.075), whiteSpace: 'nowrap', opacity: 0 } }, cell);
      NM.el('span', { text: 'الساعة 10 · ' }, tip); const val = NM.el('span', { text: v === 'count' ? '0%' : '72%' }, tip);
      NM.run('tooltip', tip, { mode: v, value: val, to: 72, suffix: '%' }, tl, 0.4); return 1.6;
    },
  });

  // DA06 live data tick: a value rolls to its new state; optional soft flash (never red/green alarm)
  NM.def('live', {
    family: 'Data', entries: ['DA06'], variants: ['update', 'flash'],
    defaults: { mode: 'update', dur: 0.3, tint: T.illumination },
    make(e, o, tl, at) {
      const h = e.offsetHeight || 20, from = e.textContent;
      e.textContent = ''; Object.assign(e.style, { position: 'relative', overflow: 'hidden', display: 'inline-block', verticalAlign: 'bottom', height: px(h), borderRadius: '6px' });
      const a = NM.el('span', { text: from, style: { display: 'block', whiteSpace: 'nowrap' } }, e), b = NM.el('span', { text: o.to, style: { display: 'block', whiteSpace: 'nowrap', position: 'absolute', top: 0, insetInlineStart: 0 } }, e);
      tl.add(at, o.dur, p => { a.style.transform = 'translateY(' + (-p * h) + 'px)'; a.style.opacity = 1 - p; b.style.transform = 'translateY(' + ((1 - p) * h) + 'px)'; b.style.opacity = p; }, { ease: 'inOut' });
      if (o.mode === 'flash') tl.add(at + o.dur, 0.3, p => { e.style.background = NM.rgba(o.tint, 0.28 * (1 - p)); }, { ease: 'out', fill: 'forwards' });
      if (o.dot && o.dotTo) { tl.add(at, o.dur * 1.5, p => { o.dot.style.background = NM.mix(o.dotFrom || T.terracotta, o.dotTo, p); }, { ease: 'inOut' }); }
      return at + o.dur + (o.mode === 'flash' ? 0.3 : 0);
    },
    demo(cell, v, tl) {
      cell.style.background = T.screen;
      const h = cell.clientHeight, list = NM.el('div', { dir: 'rtl', style: { position: 'absolute', left: '8%', right: '8%', top: '12%', fontFamily: T.font, fontSize: px(h * 0.085), color: T.ink } }, cell);
      const rows = [['باب الملك عبدالعزيز', 'مزدحم', 'متوسط'], ['باب الملك فهد', 'متوسط', 'متوسط'], ['باب السلام', 'منخفض', 'منخفض']];
      let tgt = null, dot = null;
      rows.forEach((r, i) => {
        const row = NM.el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff', borderRadius: '12px', padding: '6px 12px', marginBottom: '6px' } }, list);
        NM.el('span', { text: r[0] }, row);
        const right = NM.el('span', { style: { display: 'flex', alignItems: 'center', gap: '6px' } }, row);
        const d = NM.el('span', { style: { width: '8px', height: '8px', borderRadius: '50%', background: i === 0 ? T.terracotta : (i === 1 ? T.gold : T.green) } }, right);
        const val = NM.el('span', { text: r[1], style: { color: T.slate } }, right);
        if (i === 0) { tgt = val; dot = d; }
      });
      NM.run('live', tgt, { mode: v, to: 'متوسط', dot, dotFrom: T.terracotta, dotTo: T.gold }, tl, 0.6); return 1.8;
    },
  });

  // DA07 event pins pop onto a map (gates, clinics, meeting points)
  NM.def('pins', {
    family: 'Data', entries: ['DA07'], variants: ['pins', 'avatars'],
    defaults: { gap: 0.08, dur: 0.32 },
    make(pins, o, tl, at) {
      return NM.seq(tl, pins, at, o.gap, o.dur, (e, p) => { e.style.opacity = NM.range(p, 0, 0.25); e.style.transform = 'translate(-50%,-100%) translateY(' + ((1 - p) * -10).toFixed(1) + 'px) scale(' + (0.6 + 0.4 * p).toFixed(3) + ')'; }, { ease: 'settle' });
    },
    demo(cell, v, tl) {
      cell.style.background = '#eef0ee';
      const w = cell.clientWidth, h = cell.clientHeight, rnd = NM.rng(9), s = h * 0.13, pins = [];
      for (let i = 0; i < 6; i++) NM.el('div', { style: { position: 'absolute', left: px((i % 3) * w / 3 + 12), top: px(Math.floor(i / 3) * h / 2 + 10), width: px(w / 3 - 24), height: px(h / 2 - 20), borderRadius: '10px', background: '#e1e5e1' } }, cell);
      const spots = [[0.2, 0.45], [0.42, 0.3], [0.63, 0.55], [0.8, 0.28], [0.32, 0.8], [0.72, 0.84]], cols = [T.teal, T.gold, T.rose, T.green, T.deepBlue, T.terracotta], letters = ['م', 'ع', 'س', 'ف', 'ن', 'ح'];
      spots.forEach((sp, i) => {
        const wrap = NM.el('div', { style: { position: 'absolute', left: px(sp[0] * w), top: px(sp[1] * h), opacity: 0, transformOrigin: '50% 100%' } }, cell);
        if (v === 'avatars') NM.el('div', { text: letters[i], style: { width: px(s * 1.4), height: px(s * 1.4), borderRadius: '50%', background: cols[i], color: '#fff', border: '2px solid #fff', boxShadow: '0 3px 10px rgba(7,8,8,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: T.font, fontWeight: 400, fontSize: px(s * 0.7) } }, wrap);
        else { const pin = NM.el('div', { style: { width: px(s), height: px(s), borderRadius: '50% 50% 50% 0', transform: 'rotate(-45deg)', background: cols[i], boxShadow: '0 3px 8px rgba(7,8,8,0.2)', margin: '0 auto ' + px(s * 0.3) } }, wrap); NM.el('div', { style: { position: 'absolute', left: '50%', top: '50%', width: px(s * 0.36), height: px(s * 0.36), margin: px(-s * 0.18), borderRadius: '50%', background: '#fff' } }, pin); }
        pins.push(wrap);
      });
      NM.run('pins', pins, {}, tl, 0.3); return 1.6;
    },
  });
})(window.NM);
