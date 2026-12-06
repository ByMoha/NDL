/* nusuk-motion · Nusuk motions (NU01–NU07, NU11, NU12, NU14–NU21, NU23–NU27). NU08–NU10 are in type.js,
   NU13 in data.js, NU22 in camera.js. Rules: tawaf runs counter-clockwise; nothing celebratory on worship;
   timers only for real holds; crowd and gate status never flash red; sacred places stay abstract (no drawn
   Kaaba or Haram skyline) until the visual-system rules and Shariah review clear an illustration. */
(function (NM) {
  'use strict';
  const T = NM.tok, U = NM.ui, px = v => Math.round(v) + 'px', TAU = Math.PI * 2;
  const pt = (cx, cy, r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  const arcD = (cx, cy, r, a0, a1, sweep) => { const p0 = pt(cx, cy, r, a0), p1 = pt(cx, cy, r, a1), large = Math.abs(a1 - a0) > Math.PI ? 1 : 0; return 'M' + p0[0].toFixed(2) + ' ' + p0[1].toFixed(2) + ' A' + r + ' ' + r + ' 0 ' + large + ' ' + sweep + ' ' + p1[0].toFixed(2) + ' ' + p1[1].toFixed(2); };
  const label = (parent, str, s) => NM.el('div', { text: str, dir: NM.isRTL(str) ? 'rtl' : 'ltr', style: Object.assign({ position: 'absolute', fontFamily: T.font, color: T.ink, whiteSpace: 'nowrap' }, s || {}) }, parent);

  // NU01 tawaf circuit ring: seven arcs fill counter-clockwise; the count reads 1–7
  NM.def('tawaf', {
    family: 'Nusuk', entries: ['NU01'], variants: ['counter', 'labels'],
    defaults: { mode: 'counter', lap: 0.6, gap: 0.05, color: T.illumination },
    make(svg, o, tl, at) {
      const W = svg.w, H = svg.h, cx = W / 2, cy = H / 2, R = H * 0.36, seg = TAU / 7, start = -Math.PI / 2;
      NM.svg('circle', { cx, cy, r: R, fill: 'none', stroke: T.pearl, 'stroke-width': H * 0.035 }, svg);
      const full = NM.svg('circle', { cx, cy, r: R, fill: 'none', stroke: o.color, 'stroke-width': H * 0.035, opacity: 0 }, svg);
      const arcs = [];
      for (let k = 0; k < 7; k++) { const a0 = start - k * seg - o.gap / 2, a1 = start - (k + 1) * seg + o.gap / 2; const p = NM.svg('path', { d: arcD(cx, cy, R, a0, a1, 0), fill: 'none', stroke: o.color, 'stroke-width': H * 0.035, 'stroke-linecap': 'round' }, svg); NM.drawable(p); arcs.push(p); }   // sweep 0 = counter-clockwise on screen
      arcs.forEach((p, k) => { const L = p.getTotalLength(); tl.add(at + k * o.lap, o.lap, q => { p.style.strokeDashoffset = L * (1 - q); }, { ease: 'inOut' }); });
      tl.add(at + 7 * o.lap, 0.4, q => { full.setAttribute('opacity', q); }, { ease: 'out' });   // the ring closes softly; no confetti
      if (o.count) tl.add(at, 7 * o.lap, (q, raw) => { const lap = Math.min(7, Math.floor(raw * 7) + 1); o.count.textContent = String(raw <= 0 ? 1 : lap); if (o.sub) o.sub.textContent = 'الشوط ' + (raw <= 0 ? 1 : lap) + ' من 7'; }, { ease: 'linear' });
      return at + 7 * o.lap + 0.4;
    },
    demo(cell, v, tl) {
      cell.style.background = T.white; const H = cell.clientHeight, svg = NM.svgIn(cell), c = NM.center(cell);
      const count = NM.text(c, '1', { fontSize: px(H * 0.2), fontWeight: 300, fontVariantNumeric: 'tabular-nums', lineHeight: 1 });
      const sub = v === 'labels' ? NM.text(c, 'الشوط 1 من 7', { fontSize: px(H * 0.06), color: T.ash, marginTop: '4px' }) : null;
      NM.run('tawaf', svg, { mode: v, count, sub, lap: 0.32 }, tl, 0.2); return 3;
    },
  });

  // NU02 Sa'ee path: a dot travels between Safa and Marwa; the path thickens each pass
  NM.def('saee', {
    family: 'Nusuk', entries: ['NU02'], variants: ['seven-passes', 'single-pass'],
    defaults: { mode: 'seven-passes', pass: 1.2 },
    make(parts, o, tl, at) {
      const { track, dot, x0, x1, count } = parts, n = o.mode === 'single-pass' ? 1 : 7;
      for (let i = 0; i < n; i++) tl.add(at + i * o.pass, o.pass, (p, raw) => { const fwd = i % 2 === 0, x = fwd ? NM.lerp(x0, x1, p) : NM.lerp(x1, x0, p); dot.setAttribute('cx', x.toFixed(1)); track.setAttribute('stroke-width', (2 + i * 1.2 + (raw >= 1 ? 1.2 : 0)).toFixed(1)); if (count) count.textContent = 'الشوط ' + (i + 1) + ' من ' + (n === 1 ? 7 : n); }, { ease: 'inOut', fill: i ? 'forwards' : 'both' });
      return at + n * o.pass;
    },
    demo(cell, v, tl) {
      cell.style.background = T.white; const H = cell.clientHeight, W = cell.clientWidth, svg = NM.svgIn(cell), y = H * 0.52, x0 = W * 0.82, x1 = W * 0.18;   // Safa on the reading side
      const track = NM.svg('line', { x1: x0, x2: x1, y1: y, y2: y, stroke: NM.rgba(T.teal, 0.35), 'stroke-width': 2, 'stroke-linecap': 'round' }, svg);
      [x0, x1].forEach(x => NM.svg('circle', { cx: x, cy: y, r: H * 0.03, fill: T.teal }, svg));
      const dot = NM.svg('circle', { cx: x0, cy: y, r: H * 0.035, fill: T.ink }, svg);
      label(cell, 'الصفا', { left: px(x0 - 30), width: '60px', textAlign: 'center', top: px(y + H * 0.07), fontSize: px(H * 0.07) });
      label(cell, 'المروة', { left: px(x1 - 30), width: '60px', textAlign: 'center', top: px(y + H * 0.07), fontSize: px(H * 0.07) });
      const count = label(cell, 'الشوط 1 من 7', { left: 0, right: 0, textAlign: 'center', top: px(H * 0.18), fontSize: px(H * 0.08), color: T.ash });
      NM.run('saee', { track, dot, x0, x1, count }, { mode: v, pass: v === 'single-pass' ? 1.2 : 0.42 }, tl, 0.2); return v === 'single-pass' ? 1.6 : 3.3;
    },
  });

  // NU03 prayer arc: the day as an arc with five prayer points; the now dot eases to the current time
  NM.def('prayerArc', {
    family: 'Nusuk', entries: ['NU03'], variants: ['arc', 'line'],
    defaults: { mode: 'arc', dur: 0.9, from: 4, to: 21, now: 14.5, prayers: [['الفجر', 5.2], ['الظهر', 12.13], ['العصر', 15.4], ['المغرب', 17.77], ['العشاء', 19.1]] },
    make(svg, o, tl, at) {
      const W = svg.w, H = svg.h, arc = o.mode === 'arc', f = h => (h - o.from) / (o.to - o.from);
      // the day reads from the right: morning on the right, night on the left
      const pos = q => arc ? pt(W / 2, H * 0.82, Math.min(W * 0.4, H * 0.62), -q * Math.PI) : [W * (0.9 - 0.8 * q), H * 0.55];
      if (arc) NM.svg('path', { d: arcD(W / 2, H * 0.82, Math.min(W * 0.4, H * 0.62), 0, -Math.PI, 0), fill: 'none', stroke: T.pearl, 'stroke-width': 2, 'stroke-dasharray': '3 5' }, svg);
      else NM.svg('line', { x1: W * 0.9, x2: W * 0.1, y1: H * 0.55, y2: H * 0.55, stroke: T.pearl, 'stroke-width': 2 }, svg);
      o.prayers.forEach((pr, i) => { const q = f(pr[1]), p = pos(q), passed = pr[1] <= o.now; NM.svg('circle', { cx: p[0], cy: p[1], r: 4, fill: passed ? T.ink : '#fff', stroke: T.ink, 'stroke-width': 1.5 }, svg); const t = NM.svg('text', { x: p[0], y: p[1] + (arc ? -10 : (i % 2 ? -12 : 20)), 'text-anchor': 'middle', 'font-size': Math.max(9, H * 0.055), 'font-family': T.font, fill: T.slate }, svg); t.textContent = pr[0]; });
      const now = NM.svg('circle', { r: 6.5, fill: T.illumination, stroke: '#fff', 'stroke-width': 2, style: 'filter:drop-shadow(0 0 6px ' + T.illumination + ')' }, svg);
      tl.add(at, o.dur, p => { const q = f(o.from + (o.now - o.from) * p), xy = pos(Math.max(0, q)); now.setAttribute('cx', xy[0].toFixed(1)); now.setAttribute('cy', xy[1].toFixed(1)); }, { ease: 'inOut' });
      return at + o.dur;
    },
    demo(cell, v, tl) { cell.style.background = T.white; const svg = NM.svgIn(cell); NM.run('prayerArc', svg, { mode: v }, tl, 0.3); return 1.6; },
  });

  // NU04 qibla settle: the needle turns and settles with at most one small overshoot, then holds still
  NM.def('qibla', {
    family: 'Nusuk', entries: ['NU04'], variants: ['needle', 'arrow'],
    defaults: { mode: 'needle', dur: 0.7, bearing: 247 },
    make(needle, o, tl, at) { tl.add(at, o.dur, p => { needle.setAttribute('transform', 'rotate(' + (o.bearing * p).toFixed(2) + ' ' + needle.cx + ' ' + needle.cy + ')'); }, { ease: 'settle' }); if (o.read) NM.run('count', o.read, { from: 0, to: o.bearing, suffix: '°', dur: o.dur }, tl, at); return at + o.dur; },
    demo(cell, v, tl) {
      cell.style.background = T.white; const svg = NM.svgIn(cell), W = svg.w, H = svg.h, cx = W / 2, cy = H * 0.46, R = H * 0.3;
      NM.svg('circle', { cx, cy, r: R, fill: T.ivory, stroke: T.pearl, 'stroke-width': 1.5 }, svg);
      for (let i = 0; i < 36; i++) { const a = i * TAU / 36, p0 = pt(cx, cy, R * 0.9, a), p1 = pt(cx, cy, R * (i % 9 ? 0.95 : 0.84), a); NM.svg('line', { x1: p0[0], y1: p0[1], x2: p1[0], y2: p1[1], stroke: T.smoke, 'stroke-width': 1 }, svg); }
      const g = NM.svg('g', {}, svg); g.cx = cx; g.cy = cy;
      if (v === 'arrow') NM.svg('path', { d: 'M' + cx + ' ' + (cy - R * 0.78) + ' L' + (cx + R * 0.2) + ' ' + (cy - R * 0.42) + ' L' + (cx + R * 0.07) + ' ' + (cy - R * 0.42) + ' L' + (cx + R * 0.07) + ' ' + (cy + R * 0.3) + ' L' + (cx - R * 0.07) + ' ' + (cy + R * 0.3) + ' L' + (cx - R * 0.07) + ' ' + (cy - R * 0.42) + ' L' + (cx - R * 0.2) + ' ' + (cy - R * 0.42) + 'Z', fill: T.ink }, g);
      else { NM.svg('path', { d: 'M' + cx + ' ' + (cy - R * 0.8) + ' L' + (cx + R * 0.08) + ' ' + cy + ' L' + (cx - R * 0.08) + ' ' + cy + 'Z', fill: T.illumination }, g); NM.svg('path', { d: 'M' + cx + ' ' + (cy + R * 0.6) + ' L' + (cx + R * 0.08) + ' ' + cy + ' L' + (cx - R * 0.08) + ' ' + cy + 'Z', fill: T.mist }, g); }
      NM.svg('circle', { cx, cy, r: R * 0.07, fill: T.ink }, svg);
      const read = label(cell, '0°', { left: 0, right: 0, textAlign: 'center', top: px(cy + R + H * 0.04), fontSize: px(H * 0.08) });
      NM.run('qibla', g, { mode: v, read }, tl, 0.4); return 1.6;
    },
  });

  // NU05 permit issued seal: a press (1.08 → 1), the colour spreads, the code resolves. Dignified, not celebratory.
  NM.def('seal', {
    family: 'Nusuk', entries: ['NU05'], variants: ['seal', 'seal-qr'],
    defaults: { mode: 'seal', color: T.green },
    make(parts, o, tl, at) {
      const { seal, fill, check, qr, caption } = parts, L = check ? NM.drawable(check) : 0;
      tl.add(at, 0.3, p => { seal.style.opacity = NM.range(p, 0, 0.3); seal.style.transform = 'scale(' + (1.08 - 0.08 * p).toFixed(3) + ')'; }, { ease: 'out' });
      tl.add(at + 0.3, 0.4, p => { fill.style.transform = 'scale(' + p.toFixed(3) + ')'; }, { ease: 'out' });
      if (check) tl.add(at + 0.55, 0.3, p => { check.style.strokeDashoffset = L * (1 - p); }, { ease: 'out' });
      if (caption) tl.add(at + 0.6, 0.3, p => { caption.style.opacity = p; }, { ease: 'out' });
      if (o.mode === 'seal-qr' && qr) { const mods = Array.from(qr.children), rnd = NM.rng(12), del = mods.map(() => rnd() * 0.35); tl.add(at + 0.8, 0.6, (p, raw, local) => { qr.style.filter = 'blur(' + ((1 - p) * 6).toFixed(1) + 'px)'; mods.forEach((m, i) => { m.style.opacity = local >= del[i] ? 1 : 0; }); }, { ease: 'out' }); return at + 1.4; }
      return at + 0.9;
    },
    demo(cell, v, tl) {
      cell.style.background = T.white; const H = cell.clientHeight, W = cell.clientWidth, qrOn = v === 'seal-qr', d = H * (qrOn ? 0.34 : 0.42);
      const seal = NM.el('div', { style: { position: 'absolute', left: px((qrOn ? W * 0.68 : W / 2) - d / 2), top: px(H * 0.4 - d / 2), width: px(d), height: px(d), borderRadius: '50%', border: '2px solid ' + T.green, overflow: 'hidden', opacity: 0 } }, cell);
      const fill = NM.el('div', { style: { position: 'absolute', inset: 0, borderRadius: '50%', background: T.green, transform: 'scale(0)' } }, seal);
      const s = NM.svg('svg', { viewBox: '0 0 100 100', width: '100%', height: '100%', style: 'position:absolute;inset:0' }, seal);
      const check = NM.svg('path', { d: 'M30 52 L45 66 L71 38', fill: 'none', stroke: '#fff', 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, s);
      const caption = label(cell, 'صدر تصريحك', { left: px((qrOn ? W * 0.68 : W / 2) - 70), width: '140px', textAlign: 'center', top: px(H * 0.4 + d / 2 + H * 0.05), fontSize: px(H * 0.075), opacity: 0 });
      let qr = null;
      if (qrOn) { const q = H * 0.42; qr = NM.el('div', { style: { position: 'absolute', left: px(W * 0.3 - q / 2), top: px(H * 0.46 - q / 2), width: px(q), height: px(q), display: 'grid', gridTemplateColumns: 'repeat(11,1fr)', gap: '1px', filter: 'blur(6px)' } }, cell); const rnd = NM.rng(5); for (let i = 0; i < 121; i++) NM.el('div', { style: { background: rnd() > 0.48 ? T.ink : 'transparent', borderRadius: '1px', opacity: 0 } }, qr); }
      NM.run('seal', { seal, fill, check, qr, caption }, { mode: v }, tl, 0.3); return 2;
    },
  });

  // NU06 ticket rise: a ticket rises from a wallet slot; its perforation draws
  NM.def('ticket', {
    family: 'Nusuk', entries: ['NU06'], variants: ['rise', 'rise-perforation'],
    defaults: { mode: 'rise', dur: 0.5 },
    make(t, o, tl, at) {
      const h = t.offsetHeight;
      tl.add(at, o.dur, p => { t.style.transform = 'translateY(' + ((1 - p) * h * 1.05).toFixed(1) + 'px)'; }, { ease: 'out' });
      if (o.mode === 'rise-perforation' && t.perf) tl.add(at + o.dur, 0.35, p => { t.perf.style.transform = 'scaleY(' + p.toFixed(3) + ')'; }, { ease: 'out' });
      else if (t.perf) t.perf.style.transform = 'scaleY(1)';
      return at + o.dur + 0.35;
    },
    demo(cell, v, tl) {
      cell.style.background = T.screen; const H = cell.clientHeight, W = cell.clientWidth, tw = H * 0.78;
      const win = NM.el('div', { style: { position: 'absolute', left: px(W / 2 - tw / 2 - 10), width: px(tw + 20), top: px(H * 0.04), height: px(H * 0.64), overflow: 'hidden' } }, cell);
      const t = U.ticket(win, { w: tw, ground: T.screen }); t.style.left = '10px'; t.style.bottom = '0';
      if (v === 'rise-perforation') t.perf.style.transform = 'scaleY(0)';
      NM.el('div', { style: { position: 'absolute', left: px(W / 2 - tw / 2 - 18), width: px(tw + 36), top: px(H * 0.66), height: px(H * 0.28), borderRadius: px(H * 0.05), background: T.ink } }, cell);
      NM.el('div', { style: { position: 'absolute', left: px(W / 2 - tw / 2 - 6), width: px(tw + 12), top: px(H * 0.66), height: '3px', borderRadius: '2px', background: T.slate } }, cell);
      NM.run('ticket', t, { mode: v }, tl, 0.3); return 1.5;
    },
  });

  // stand-in Nusuk illustration for demos: soft dunes and a sun in DL colours (no sacred buildings)
  U.art = function (parent) {
    const a = NM.box(parent, { background: 'linear-gradient(180deg,' + T.longing + ' 0%,' + NM.mix(T.rose, T.longing, 0.5) + ' 55%,' + T.rose + ' 100%)', overflow: 'hidden' });
    NM.el('div', { style: { position: 'absolute', left: '58%', top: '22%', width: '22%', paddingTop: '22%', borderRadius: '50%', background: NM.rgba('#fff7e6', 0.9) } }, a);
    [[T.terracotta, '-10%', '62%', '80%'], [NM.mix(T.terracotta, T.ink, 0.3), '35%', '70%', '90%']].forEach(d => NM.el('div', { style: { position: 'absolute', left: d[1], top: d[2], width: d[3], height: '80%', borderRadius: '50% 50% 0 0', background: d[0] } }, a));
    return a;
  };

  // NU07 watercolour bloom reveals a Nusuk illustration
  NM.def('bloom', {
    family: 'Nusuk', entries: ['NU07'], variants: ['from-centre', 'from-corner'],
    defaults: { mode: 'from-centre', dur: 1.5 },
    make(pair, o, tl, at) { return NM.transition('bloom', pair, tl, at, o.dur, o.ctx, o.mode === 'from-corner' ? { x: 0.92, y: 0.1 } : { x: 0.5, y: 0.55 }); },
    demo(cell, v, tl) { const a = NM.box(cell, { background: T.white }); NM.text(NM.center(a), 'رحلتك تبدأ', { fontSize: px(cell.clientHeight * 0.12) }); const b = NM.box(cell, { opacity: 0 }); U.art(b); NM.run('bloom', [a, b], { mode: v, ctx: { el: cell, w: cell.clientWidth, h: cell.clientHeight } }, tl, 0.3); return 2.2; },
  });

  // NU11 arch reveal: an arch-shaped mask opens onto the scene (or closes)
  NM.def('arch', {
    family: 'Nusuk', entries: ['NU11'], variants: ['open', 'close'],
    defaults: { mode: 'open', dur: 0.7 },
    make(pair, o, tl, at) { return NM.transition('arch', pair, tl, at, o.dur, o.ctx, { close: o.mode === 'close' }); },
    demo(cell, v, tl) { const pair = NM.demoPair(cell, 'نسك', 'المدينة المنورة', { aBg: T.white, bBg: T.green }); NM.run('arch', v === 'close' ? [pair[1], pair[0]] : pair, { mode: v, ctx: { el: cell, w: cell.clientWidth, h: cell.clientHeight } }, tl, 0.4); if (v === 'close') { pair[1].style.opacity = 1; } return 1.4; },
  });

  // NU12 geometric assemble: eight-point star tiles assemble from the centre outward (or dissolve)
  NM.def('girih', {
    family: 'Nusuk', entries: ['NU12'], variants: ['assemble', 'dissolve'],
    defaults: { mode: 'assemble', gap: 0.06, dur: 0.4, size: 0.18, color: T.illumination, inner: 0, outer: 0 },
    make(svg, o, tl, at) {
      const W = svg.w, H = svg.h, s = H * o.size, cx = W / 2, cy = H / 2, tiles = [];
      for (let y = -s; y < H + s; y += s) for (let x = -s; x < W + s; x += s) {
        const tx = x + ((Math.round(y / s) % 2) ? s / 2 : 0), d = Math.hypot(tx - cx, y - cy) / s;
        const dp = Math.hypot(tx - cx, y - cy); if ((o.inner && dp < o.inner) || (o.outer && dp > o.outer)) continue;
        const p = NM.svg('path', { d: NM.star8(0, 0, s * 0.42), fill: 'none', stroke: o.color, 'stroke-width': 1.3, opacity: 0 }, svg);
        tiles.push({ p, x: tx, y, d });
      }
      const maxD = Math.max.apply(null, tiles.map(t => t.d));
      tiles.forEach(t => { const ring = Math.round(o.mode === 'dissolve' ? maxD - t.d : t.d); tl.add(at + ring * o.gap * 2, o.dur, p => { const k = o.mode === 'dissolve' ? 1 - p : p; t.p.setAttribute('opacity', (k * 0.7).toFixed(3)); t.p.setAttribute('transform', 'translate(' + t.x.toFixed(1) + ',' + t.y.toFixed(1) + ') rotate(' + ((1 - k) * 22.5).toFixed(1) + ') scale(' + (0.6 + 0.4 * k).toFixed(3) + ')'); }, { ease: 'out' }); });
      return at + Math.round(maxD) * o.gap * 2 + o.dur;
    },
    demo(cell, v, tl) { cell.style.background = T.ink; const svg = NM.svgIn(cell); NM.run('girih', svg, { mode: v }, tl, 0.1); return 2.2; },
  });

  // NU14 group gather: scattered members ease to the meeting point (or scatter from it)
  NM.def('gather', {
    family: 'Nusuk', entries: ['NU14'], variants: ['gather', 'scatter'],
    defaults: { mode: 'gather', dur: 0.9, gap: 0.06 },
    make(parts, o, tl, at) {
      const { dots, from, to } = parts;
      dots.forEach((d, i) => tl.add(at + i * o.gap, o.dur, p => { const k = o.mode === 'scatter' ? 1 - p : p; d.style.left = px(NM.lerp(from[i][0], to[i][0], k)); d.style.top = px(NM.lerp(from[i][1], to[i][1], k)); }, { ease: 'inOut' }));
      if (parts.note) tl.add(at + (dots.length - 1) * o.gap + o.dur, 0.3, p => { parts.note.style.opacity = o.mode === 'scatter' ? 0 : p; }, { ease: 'out' });
      return at + (dots.length - 1) * o.gap + o.dur + 0.3;
    },
    demo(cell, v, tl) {
      cell.style.background = '#eef0ee'; const W = cell.clientWidth, H = cell.clientHeight, rnd = NM.rng(14), n = 9, s = H * 0.075, mx = W * 0.5, my = H * 0.5;
      const pin = NM.el('div', { style: { position: 'absolute', left: px(mx - s * 0.6), top: px(my - s * 0.6), width: px(s * 1.2), height: px(s * 1.2), borderRadius: '50%', background: T.ink, boxShadow: '0 0 0 6px ' + NM.rgba(T.ink, 0.12) } }, cell);
      const cols = [T.teal, T.gold, T.rose, T.green, T.deepBlue, T.lilac, T.terracotta, T.sand, T.teal], dots = [], from = [], to = [];
      for (let i = 0; i < n; i++) { from.push([W * (0.06 + rnd() * 0.88) - s / 2, H * (0.08 + rnd() * 0.84) - s / 2]); const a = i / n * TAU; to.push([mx + Math.cos(a) * s * 1.9 - s / 2, my + Math.sin(a) * s * 1.9 - s / 2]); dots.push(NM.el('div', { style: { position: 'absolute', width: px(s), height: px(s), borderRadius: '50%', background: cols[i], border: '2px solid #fff', boxSizing: 'border-box' } }, cell)); }
      const note = label(cell, 'مجموعتك معًا', { left: 0, right: 0, textAlign: 'center', top: px(H * 0.8), fontSize: px(H * 0.075), opacity: 0 });
      NM.run('gather', { dots, from, to, note }, { mode: v }, tl, 0.3); return 2;
    },
  });

  // NU15 crowd level breathe: density cells ease between levels in DL colours; no red flashing
  NM.def('crowd', {
    family: 'Nusuk', entries: ['NU15'], variants: ['grid', 'map'],
    defaults: { dur: 0.6, levels: [T.green, T.gold, T.terracotta] },
    make(cells, o, tl, at) {
      const from = o.from, to = o.to, col = l => o.levels[l];
      cells.forEach((c, i) => { if (from[i] === to[i]) { c.style.background = NM.rgba(col(from[i]), 0.55); return; } tl.add(at + (i % 5) * 0.04, o.dur, p => { c.style.background = NM.mix(NM.mix(col(from[i]), '#ffffff', 0.45), NM.mix(col(to[i]), '#ffffff', 0.45), p); }, { ease: 'inOut' }); });
      return at + 0.2 + o.dur;
    },
    demo(cell, v, tl) {
      cell.style.background = T.white; const W = cell.clientWidth, H = cell.clientHeight, rnd = NM.rng(v === 'map' ? 3 : 15), cells = [], from = [], to = [];
      if (v === 'grid') { const g = NM.el('div', { style: { position: 'absolute', inset: '12% 10%', display: 'grid', gridTemplateColumns: 'repeat(8,1fr)', gap: '4px' } }, cell); for (let i = 0; i < 32; i++) cells.push(NM.el('div', { style: { borderRadius: '6px' } }, g)); }
      else { const zones = [[0.08, 0.1, 0.36, 0.38], [0.48, 0.08, 0.44, 0.3], [0.1, 0.54, 0.3, 0.36], [0.44, 0.44, 0.24, 0.46], [0.72, 0.44, 0.2, 0.46]]; zones.forEach(z => cells.push(NM.el('div', { style: { position: 'absolute', left: (z[0] * 100) + '%', top: (z[1] * 100) + '%', width: (z[2] * 100) + '%', height: (z[3] * 100) + '%', borderRadius: '14px' } }, cell))); }
      cells.forEach((c, i) => { const a = Math.floor(rnd() * 3); from.push(a); to.push(Math.max(0, a - (rnd() < 0.6 ? 1 : 0))); c.style.background = NM.mix(NM.tok.green, '#fff', 0.45); });
      NM.run('crowd', cells, { from, to }, tl, 0.5); return 1.6;
    },
  });

  // NU16 journey step rail: steps light in order (the Umrah guide overview)
  NM.def('rail', {
    family: 'Nusuk', entries: ['NU16'], variants: ['horizontal', 'vertical'],
    defaults: { mode: 'horizontal', step: 0.3, gap: 0.15, color: T.illumination },
    make(parts, o, tl, at) {
      const { nodes, segs } = parts;
      nodes.forEach((n, i) => {
        const t = at + i * (o.step + o.gap);
        tl.add(t, o.step, p => { n.style.background = NM.mix(T.pearl, o.color, p); n.style.transform = 'scale(' + (1 + 0.15 * Math.sin(Math.PI * p)).toFixed(3) + ')'; if (n.lab) n.lab.style.color = NM.mix(T.smoke, T.ink, p); }, { ease: 'out' });
        if (segs[i]) tl.add(t + o.step * 0.6, o.gap + o.step * 0.4, p => { segs[i].style.transform = (o.mode === 'vertical' ? 'scaleY(' : 'scaleX(') + p.toFixed(3) + ')'; }, { ease: 'inOut' });
      });
      return at + nodes.length * (o.step + o.gap);
    },
    demo(cell, v, tl) {
      cell.style.background = T.white; const W = cell.clientWidth, H = cell.clientHeight, vt = v === 'vertical', steps = ['الميقات', 'الإحرام', 'الطواف', 'السعي', 'التحلل'], n = steps.length, r = H * 0.045, nodes = [], segs = [];
      const P = i => vt ? [W * 0.62, H * (0.12 + 0.76 * i / (n - 1))] : [W * (0.88 - 0.76 * i / (n - 1)), H * 0.45];
      for (let i = 0; i < n - 1; i++) { const a = P(i), b = P(i + 1); NM.el('div', { style: { position: 'absolute', left: px(Math.min(a[0], b[0])), top: px(Math.min(a[1], b[1]) - 1), width: px(vt ? 2 : Math.abs(b[0] - a[0])), height: px(vt ? Math.abs(b[1] - a[1]) : 2), background: T.pearl } }, cell); segs.push(NM.el('div', { style: { position: 'absolute', left: px(Math.min(a[0], b[0])), top: px(Math.min(a[1], b[1]) - 1), width: px(vt ? 2 : Math.abs(b[0] - a[0])), height: px(vt ? Math.abs(b[1] - a[1]) : 2), background: T.illumination, transformOrigin: vt ? '50% 0' : '100% 50%', transform: vt ? 'scaleY(0)' : 'scaleX(0)' } }, cell)); }
      steps.forEach((s, i) => { const p = P(i), nd = NM.el('div', { style: { position: 'absolute', left: px(p[0] - r), top: px(p[1] - r), width: px(2 * r), height: px(2 * r), borderRadius: '50%', background: T.pearl, zIndex: 2 } }, cell); nd.lab = label(cell, s, vt ? { left: px(p[0] - r - 90), width: '80px', textAlign: 'right', top: px(p[1] - H * 0.045), fontSize: px(H * 0.065), color: T.smoke } : { left: px(p[0] - 36), width: '72px', textAlign: 'center', top: px(p[1] + r + 4), fontSize: px(H * 0.065), color: T.smoke }); nodes.push(nd); });
      NM.run('rail', { nodes, segs }, { mode: v }, tl, 0.3); return 2.8;
    },
  });

  // NU17 dawn gradient: night ink warms to dawn gold (or the reverse at dusk)
  NM.def('dawn', {
    family: 'Nusuk', entries: ['NU17'], variants: ['dawn', 'dusk'],
    defaults: { mode: 'dawn', dur: 3.5 },
    make(sky, o, tl, at) {
      const night = [T.ink, T.deepBlue, NM.mix(T.deepBlue, T.lilac, 0.4)], day = [NM.mix(T.deepBlue, T.sand, 0.55), T.longing, '#fff4dc'];
      tl.add(at, o.dur, p => { const k = o.mode === 'dusk' ? 1 - p : p; sky.style.background = 'linear-gradient(180deg,' + NM.mix(night[0], day[0], k) + ' 0%,' + NM.mix(night[1], day[1], k) + ' 62%,' + NM.mix(night[2], day[2], k) + ' 100%)'; if (o.text) o.text.style.color = NM.mix('#ffffff', T.ink, NM.range(k, 0.5, 1)); }, { ease: 'inOut' });
      return at + o.dur;
    },
    demo(cell, v, tl) { const sky = NM.box(cell), t = NM.demoText(cell, v === 'dawn' ? 'الفجر 5:12' : 'المغرب 17:46', { size: 0.13 }); NM.run('dawn', sky, { mode: v, text: t, dur: 2.6 }, tl, 0.2); return 3; },
  });

  // NU18 thikr bead ripple: each count sends one soft ripple; no streaks or scores
  NM.def('beads', {
    family: 'Nusuk', entries: ['NU18'], variants: ['ripple'],
    defaults: { every: 0.45, n: 5, color: T.teal },
    make(parts, o, tl, at) {
      const { host, count } = parts, H = host.clientHeight;
      for (let i = 0; i < o.n; i++) {
        const r = NM.el('div', { style: { position: 'absolute', left: '50%', top: '50%', width: px(H * 0.34), height: px(H * 0.34), margin: px(-H * 0.17), borderRadius: '50%', border: '1.5px solid ' + o.color, opacity: 0 } }, host);
        tl.add(at + i * o.every, 0.4, p => { r.style.opacity = (0.6 * (1 - p)).toFixed(3); r.style.transform = 'scale(' + (1 + 0.8 * p).toFixed(3) + ')'; }, { ease: 'out', fill: 'forwards' });
        tl.add(at + i * o.every, 0.01, () => { count.textContent = String((o.start || 0) + i + 1); }, { fill: 'forwards' });
      }
      return at + (o.n - 1) * o.every + 0.4;
    },
    demo(cell, v, tl) { cell.style.background = T.white; const host = NM.box(cell), c = NM.center(cell), count = NM.text(c, '0', { fontSize: px(cell.clientHeight * 0.2), fontWeight: 300, fontVariantNumeric: 'tabular-nums' }); NM.text(c, 'سبحان الله', { fontSize: px(cell.clientHeight * 0.065), color: T.ash }); NM.run('beads', { host, count }, {}, tl, 0.3); return 2.6; },
  });

  // NU19 genuine hold timer: a calm ring drains in real time for a real booking hold (Scarcity rule)
  NM.def('hold', {
    family: 'Nusuk', entries: ['NU19'], variants: ['ring', 'bar'],
    defaults: { mode: 'ring', total: 600, left: 312, run: 3 },
    make(parts, o, tl, at) {
      const { arc, bar, read } = parts, L = arc ? arc.getTotalLength() : 0;
      if (arc) arc.style.strokeDasharray = L + ' ' + L;
      tl.add(at, o.run, (p, raw, local) => { const left = Math.max(0, o.left - Math.max(0, local)), f = left / o.total; if (arc) arc.style.strokeDashoffset = (L * (1 - f)).toFixed(2); if (bar) bar.style.transform = 'scaleX(' + f.toFixed(4) + ')'; if (read) { const s = Math.ceil(left); read.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); } }, { ease: 'linear' });
      return at + o.run;
    },
    demo(cell, v, tl) {
      cell.style.background = T.white; const W = cell.clientWidth, H = cell.clientHeight, parts = {};
      if (v === 'ring') { const svg = NM.svgIn(cell), cx = W / 2, cy = H * 0.45, R = H * 0.28; NM.svg('circle', { cx, cy, r: R, fill: 'none', stroke: T.pearl, 'stroke-width': 5 }, svg); parts.arc = NM.svg('circle', { cx, cy, r: R, fill: 'none', stroke: T.ink, 'stroke-width': 5, 'stroke-linecap': 'round', transform: 'rotate(-90 ' + cx + ' ' + cy + ')' }, svg); parts.read = label(cell, '5:12', { left: 0, right: 0, textAlign: 'center', top: px(cy - H * 0.07), fontSize: px(H * 0.1), fontVariantNumeric: 'tabular-nums' }); }
      else { const track = NM.el('div', { style: { position: 'absolute', left: '14%', right: '14%', top: '52%', height: '6px', borderRadius: '3px', background: T.pearl, overflow: 'hidden' } }, cell); parts.bar = NM.el('div', { style: { width: '100%', height: '100%', background: T.ink, transformOrigin: '100% 50%' } }, track); parts.read = label(cell, '5:12', { right: '14%', top: '30%', fontSize: px(H * 0.09), fontVariantNumeric: 'tabular-nums' }); }
      label(cell, 'نحجز لك المقعد', { left: 0, right: 0, textAlign: 'center', top: px(H * 0.8), fontSize: px(H * 0.065), color: T.ash });
      NM.run('hold', parts, { mode: v }, tl, 0); return 3;
    },
  });

  // NU20 heat advisory gauge: fills to the current level beside the advisory (safety; sound M11)
  NM.def('gauge', {
    family: 'Nusuk', entries: ['NU20'], variants: ['gauge', 'bar'],
    defaults: { mode: 'gauge', dur: 0.6, level: 0.78 },
    make(parts, o, tl, at) {
      const { arc, bar, read } = parts, L = arc ? arc.getTotalLength() : 0;
      if (arc) { arc.style.strokeDasharray = L + ' ' + L; arc.style.strokeDashoffset = L; }
      tl.add(at, o.dur, p => { if (arc) arc.style.strokeDashoffset = (L * (1 - o.level * p)).toFixed(2); if (bar) bar.style.transform = 'scaleX(' + (o.level * p).toFixed(4) + ')'; }, { ease: 'out' });
      if (read) NM.run('count', read, { from: 30, to: o.temp || 44, suffix: '°', dur: o.dur }, tl, at);
      return at + o.dur;
    },
    demo(cell, v, tl) {
      cell.style.background = T.white; const W = cell.clientWidth, H = cell.clientHeight, parts = {}, id = 'g' + Math.random().toString(36).slice(2, 6);
      if (v === 'gauge') { const svg = NM.svgIn(cell), cx = W / 2, cy = H * 0.66, R = H * 0.4, gr = NM.svg('linearGradient', { id, x1: 0, x2: 1, y1: 0, y2: 0 }, svg); NM.svg('stop', { offset: 0, 'stop-color': T.gold }, gr); NM.svg('stop', { offset: 1, 'stop-color': T.terracotta }, gr); NM.svg('path', { d: arcD(cx, cy, R, Math.PI, 0, 1), fill: 'none', stroke: T.pearl, 'stroke-width': 10, 'stroke-linecap': 'round' }, svg); parts.arc = NM.svg('path', { d: arcD(cx, cy, R, Math.PI, 0, 1), fill: 'none', stroke: 'url(#' + id + ')', 'stroke-width': 10, 'stroke-linecap': 'round' }, svg); parts.read = label(cell, '30°', { left: 0, right: 0, textAlign: 'center', top: px(cy - H * 0.2), fontSize: px(H * 0.13) }); }
      else { const track = NM.el('div', { style: { position: 'absolute', left: '12%', right: '12%', top: '48%', height: '10px', borderRadius: '5px', background: T.pearl, overflow: 'hidden' } }, cell); parts.bar = NM.el('div', { style: { width: '100%', height: '100%', background: 'linear-gradient(270deg,' + T.gold + ',' + T.terracotta + ')', transformOrigin: '100% 50%', transform: 'scaleX(0)' } }, track); parts.read = label(cell, '30°', { right: '12%', top: '22%', fontSize: px(H * 0.12) }); }
      label(cell, 'حرارة مرتفعة · اشرب الماء', { left: 0, right: 0, textAlign: 'center', top: px(H * 0.78), fontSize: px(H * 0.065), color: T.slate });
      NM.run('gauge', parts, { mode: v }, tl, 0.3); return 1.4;
    },
  });

  // NU21 gate status flip: closed → open with its status colour (live and genuine only)
  NM.def('gate', {
    family: 'Nusuk', entries: ['NU21'], variants: ['flip', 'fade'],
    defaults: { mode: 'flip', dur: 0.4 },
    make(parts, o, tl, at) {
      const { card, front, back } = parts;
      if (o.mode === 'flip') tl.add(at, o.dur, p => { card.style.transform = 'rotateX(' + (180 * p).toFixed(1) + 'deg)'; }, { ease: 'inOut' });
      else tl.add(at, o.dur, p => { front.style.opacity = 1 - p; back.style.opacity = p; }, { ease: 'inOut' });
      return at + o.dur;
    },
    demo(cell, v, tl) {
      cell.style.background = T.screen; const H = cell.clientHeight, W = cell.clientWidth, flip = v === 'flip';
      const host = NM.el('div', { style: { position: 'absolute', left: '14%', right: '14%', top: '30%', height: '40%', perspective: px(H * 3) } }, cell);
      const card = NM.el('div', { style: { position: 'absolute', inset: 0, transformStyle: 'preserve-3d' } }, host);
      const face = (txt, col, backside) => { const f = NM.el('div', { dir: 'rtl', style: { position: 'absolute', inset: 0, borderRadius: '14px', background: '#fff', boxShadow: '0 4px 14px rgba(7,8,8,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 6%', fontFamily: T.font, fontSize: px(H * 0.08), color: T.ink, backfaceVisibility: 'hidden', transform: backside && flip ? 'rotateX(180deg)' : 'none', opacity: !flip && backside ? 0 : 1 } }, card); NM.el('span', { text: 'باب الملك فهد' }, f); const ch = NM.el('span', { style: { display: 'flex', alignItems: 'center', gap: '6px', color: T.slate } }, f); NM.el('span', { style: { width: '8px', height: '8px', borderRadius: '50%', background: col } }, ch); NM.el('span', { text: txt }, ch); return f; };
      const front = face('مغلق', T.smoke, false), back = face('مفتوح', T.green, true);
      NM.run('gate', { card, front, back }, { mode: v }, tl, 0.6); return 1.4;
    },
  });

  // NU23 converging rings: people arriving from everywhere (sacred imagery needs review first)
  NM.def('converge', {
    family: 'Nusuk', entries: ['NU23'], variants: ['inward', 'outward'],
    defaults: { mode: 'inward', n: 5, dur: 2.4, color: T.gold },
    make(host, o, tl, at) {
      const H = host.clientHeight, W = host.clientWidth, R = Math.hypot(W, H) * 0.6;
      let end = at;
      for (let i = 0; i < o.n; i++) {
        const r = NM.el('div', { style: { position: 'absolute', left: '50%', top: '50%', width: px(2 * R), height: px(2 * R), margin: px(-R), borderRadius: '50%', border: '1.5px solid ' + o.color, opacity: 0 } }, host);
        end = tl.add(at + i * (o.dur / o.n) * 0.6, o.dur, p => { const k = o.mode === 'inward' ? 1 - p : p; r.style.transform = 'scale(' + Math.max(0.02, k).toFixed(3) + ')'; r.style.opacity = (Math.sin(Math.PI * p) * 0.8).toFixed(3); }, { ease: 'inOut', fill: 'forwards' });
      }
      return end;
    },
    demo(cell, v, tl) { cell.style.background = T.ink; const host = NM.box(cell); const dot = NM.el('div', { style: { position: 'absolute', left: '50%', top: '50%', width: '10px', height: '10px', margin: '-5px', borderRadius: '50%', background: T.gold } }, cell); NM.run('converge', host, { mode: v }, tl, 0.2); return 3.6; },
  });

  // NU24 water ripple: soft rings on a water surface (Zamzam, hydration)
  NM.def('water', {
    family: 'Nusuk', entries: ['NU24'], variants: ['ripple'],
    defaults: { n: 3, every: 0.6, dur: 1.2 },
    make(host, o, tl, at) {
      const H = host.clientHeight, W = host.clientWidth;
      let end = at;
      for (let i = 0; i < o.n; i++) { const r = NM.el('div', { style: { position: 'absolute', left: '50%', top: '60%', width: px(W * 0.2), height: px(H * 0.12), marginLeft: px(-W * 0.1), marginTop: px(-H * 0.06), borderRadius: '50%', border: '2px solid ' + NM.rgba('#ffffff', 0.8), opacity: 0 } }, host); end = tl.add(at + i * o.every, o.dur, p => { r.style.opacity = (0.8 * (1 - p)).toFixed(3); r.style.transform = 'scale(' + (1 + 3 * p).toFixed(3) + ')'; }, { ease: 'out', fill: 'forwards' }); }
      return end;
    },
    demo(cell, v, tl) { cell.style.background = 'linear-gradient(180deg,' + NM.mix(T.teal, '#ffffff', 0.35) + ',' + T.teal + ')'; const host = NM.box(cell); NM.text(NM.el('div', { style: { position: 'absolute', left: 0, right: 0, top: '16%' } }, cell), 'ماء زمزم', { fontSize: px(cell.clientHeight * 0.1), color: '#fff' }); NM.run('water', host, {}, tl, 0.3); return 2.6; },
  });

  // NU25 hilal: the crescent waxes, or is sighted above the horizon (Hijri dates, the start of a month)
  NM.def('hilal', {
    family: 'Nusuk', entries: ['NU25'], variants: ['wax', 'sighting'],
    defaults: { mode: 'wax', dur: 1.6 },
    make(parts, o, tl, at) {
      const { shadow, moon, glow } = parts, r = +moon.getAttribute('r'), cx = +moon.getAttribute('cx');
      if (o.mode === 'wax') tl.add(at, o.dur, p => { shadow.setAttribute('cx', (cx - r * (0.35 + 0.5 * p)).toFixed(1)); }, { ease: 'inOut' });
      else { const cy = +moon.getAttribute('cy'); tl.add(at, o.dur, p => { const y = cy + r * 1.6 * (1 - p); moon.setAttribute('cy', y.toFixed(1)); shadow.setAttribute('cy', (y - r * 0.12).toFixed(1)); parts.g.setAttribute('opacity', NM.range(p, 0, 0.4)); if (glow) glow.style.opacity = NM.range(p, 0.5, 1) * 0.8; }, { ease: 'out' }); }
      return at + o.dur;
    },
    demo(cell, v, tl) {
      cell.style.background = 'linear-gradient(180deg,' + T.ink + ',' + T.deepBlue + ')'; const svg = NM.svgIn(cell), W = svg.w, H = svg.h, cx = W * 0.5, cy = H * 0.42, r = H * 0.2, id = 'm' + Math.random().toString(36).slice(2, 6);
      const mask = NM.svg('mask', { id }, svg); NM.svg('rect', { x: 0, y: 0, width: W, height: H, fill: '#fff' }, mask);
      const shadow = NM.svg('circle', { cx: cx - r * (v === 'wax' ? 0.35 : 0.8), cy: cy - r * 0.12, r: r * 1.02, fill: '#000' }, mask);
      const glow = NM.el('div', { style: { position: 'absolute', left: px(cx - r * 2), top: px(cy - r * 2), width: px(r * 4), height: px(r * 4), borderRadius: '50%', background: 'radial-gradient(closest-side,' + NM.rgba(T.longing, 0.35) + ',transparent)', opacity: v === 'wax' ? 0.6 : 0 } }, cell);
      svg.parentNode.appendChild(svg);
      const g = NM.svg('g', { mask: 'url(#' + id + ')' }, svg), moon = NM.svg('circle', { cx, cy, r, fill: T.longing }, g);
      if (v === 'sighting') { NM.svg('rect', { x: 0, y: H * 0.68, width: W, height: H * 0.32, fill: T.ink }, svg); g.setAttribute('opacity', 0); }
      NM.text(NM.el('div', { style: { position: 'absolute', left: 0, right: 0, bottom: '8%' } }, cell), 'جمادى الآخرة 1448', { fontSize: px(H * 0.075), color: NM.rgba('#ffffff', 0.85) });
      NM.run('hilal', { shadow, moon, glow, g }, { mode: v }, tl, 0.3); return 2.2;
    },
  });

  // NU26 queue advance: your place moves up as people ahead are served (calm; no countdown pressure)
  NM.def('queue', {
    family: 'Nusuk', entries: ['NU26'], variants: ['advance', 'your-turn'],
    defaults: { mode: 'advance', step: 0.5 },
    make(parts, o, tl, at) {
      const { dots, you, read, gapPx } = parts, n = o.mode === 'your-turn' ? dots.length : 2;
      for (let s = 0; s < n; s++) {
        const t = at + s * (o.step + 0.25);
        tl.add(t, o.step, p => { dots.forEach((d, i) => { const k = i - s; if (k < 0) return; if (k === 0) { d.style.opacity = (1 - p).toFixed(3); d.style.transform = 'translateX(' + (gapPx * (s + 0.8 * p)).toFixed(1) + 'px)'; } else d.style.transform = 'translateX(' + (gapPx * (s + p)).toFixed(1) + 'px)'; }); you.style.transform = 'translateX(' + (gapPx * (s + p)).toFixed(1) + 'px)'; }, { ease: 'inOut', fill: s ? 'forwards' : 'both' });
        tl.add(t + o.step, 0.01, () => { const left = dots.length - s - 1; read.textContent = left > 0 ? 'أمامك ' + left : 'حان دورك'; }, { fill: 'forwards' });
      }
      return at + n * (o.step + 0.25);
    },
    demo(cell, v, tl) {
      cell.style.background = T.white; const W = cell.clientWidth, H = cell.clientHeight, s = H * 0.1, gapPx = s * 1.8, n = 4, y = H * 0.48, x0 = W * 0.78, dots = [];
      for (let i = 0; i < n; i++) dots.push(NM.el('div', { style: { position: 'absolute', left: px(x0 - i * gapPx), top: px(y), width: px(s), height: px(s), borderRadius: '50%', background: T.mist } }, cell));
      const you = NM.el('div', { style: { position: 'absolute', left: px(x0 - n * gapPx), top: px(y - s * 0.15), width: px(s * 1.3), height: px(s * 1.3), borderRadius: '50%', background: T.illumination } }, cell);
      const read = label(cell, 'أمامك ' + n, { left: 0, right: 0, textAlign: 'center', top: px(H * 0.18), fontSize: px(H * 0.09) });
      NM.run('queue', { dots, you, read, gapPx }, { mode: v }, tl, 0.4); return v === 'your-turn' ? 3.6 : 2;
    },
  });

  // NU27 miqat boundary: the route reaches the miqat ring and a quiet note appears (flights, the Umrah journey)
  NM.def('miqat', {
    family: 'Nusuk', entries: ['NU27'], variants: ['approach', 'cross'],
    defaults: { mode: 'cross', dur: 2 },
    make(parts, o, tl, at) {
      const { path, dot, ring, note } = parts, L = path.getTotalLength(), stop = o.mode === 'approach' ? 0.62 : 1;
      tl.add(at, o.dur, p => { const q = p * stop, xy = path.getPointAtLength(L * q); dot.setAttribute('transform', 'translate(' + xy.x.toFixed(1) + ',' + xy.y.toFixed(1) + ')'); }, { ease: 'inOut' });
      tl.add(at + o.dur * (o.mode === 'approach' ? 0.7 : 0.62), 0.5, p => { ring.setAttribute('stroke-opacity', (0.45 + 0.55 * p).toFixed(2)); note.style.opacity = p; note.style.transform = 'translateY(' + ((1 - p) * 8).toFixed(1) + 'px)'; }, { ease: 'out' });
      return at + o.dur + 0.3;
    },
    demo(cell, v, tl) {
      cell.style.background = '#eef0ee'; const svg = NM.svgIn(cell), W = svg.w, H = svg.h, mx = W * 0.3, my = H * 0.58;
      const ring = NM.svg('circle', { cx: mx, cy: my, r: H * 0.3, fill: 'none', stroke: T.teal, 'stroke-width': 2, 'stroke-dasharray': '5 5', 'stroke-opacity': 0.45 }, svg);
      NM.svg('circle', { cx: mx, cy: my, r: 5, fill: T.ink }, svg);
      const path = NM.svg('path', { d: 'M' + (W * 0.95) + ' ' + (H * 0.12) + ' Q' + (W * 0.6) + ' ' + (H * 0.2) + ' ' + (mx + 8) + ' ' + (my - 8), fill: 'none', stroke: NM.rgba(T.ink, 0.3), 'stroke-width': 1.5, 'stroke-dasharray': '2 4' }, svg);
      const dot = NM.svg('g', {}, svg); NM.svg('circle', { r: 6, fill: T.illumination, stroke: '#fff', 'stroke-width': 2 }, dot);
      const note = NM.el('div', { text: v === 'approach' ? 'الميقات بعد 20 دقيقة' : 'أنت الآن عند الميقات', dir: 'rtl', style: { position: 'absolute', right: '6%', bottom: '10%', background: T.ink, color: '#fff', borderRadius: '12px', padding: '6px 12px', fontFamily: T.font, fontSize: px(H * 0.07), opacity: 0 } }, cell);
      NM.run('miqat', { path, dot, ring, note }, { mode: v }, tl, 0.2); return 2.6;
    },
  });
})(window.NM);
