/* nusuk-motion · light and particles (LP01–LP12). LP13 pixel dissolve and LP14 sunburst with cash are avoids.
   Light is used sparingly: one pulse, no loops at rest, nothing celebratory on worship content (M8). */
(function (NM) {
  'use strict';
  const T = NM.tok, px = v => Math.round(v) + 'px';
  const twinkle = (s, x, y, p, rot) => { const k = Math.sin(Math.PI * p); s.setAttribute('opacity', k.toFixed(3)); s.setAttribute('transform', 'translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ') rotate(' + ((rot || 0) + p * 45).toFixed(1) + ') scale(' + (0.2 + 0.8 * k).toFixed(3) + ')'); };

  // LP01 sparkle twinkle (sparing; never on completing a rite)
  NM.def('sparkle', {
    family: 'Light', entries: ['LP01'], variants: ['few', 'trail'],
    defaults: { mode: 'few', n: 4, each: 0.5, gap: 0.16, color: T.illumination },
    make(svg, o, tl, at) {
      const W = svg.w, H = svg.h, cx = (o.cx || 0.5) * W, cy = (o.cy || 0.5) * H, R = (o.r || 0.3) * H, rnd = NM.rng(o.seed || 21);
      let end = at;
      for (let i = 0; i < o.n; i++) {
        const s = NM.svg('path', { d: NM.star4(0, 0, H * (0.035 + rnd() * 0.04)), fill: o.color, opacity: 0 }, svg);
        let x, y;
        if (o.mode === 'trail') { const a = Math.PI * (1.1 - 0.9 * i / (o.n - 1)); x = cx + Math.cos(a) * R * 1.5; y = cy - Math.sin(a) * R; }
        else { const a = (i / o.n) * Math.PI * 2 + 0.6; x = cx + Math.cos(a) * R * (1.2 + rnd() * 0.5); y = cy + Math.sin(a) * R * (0.8 + rnd() * 0.3); }
        end = tl.add(at + i * o.gap, o.each, p => twinkle(s, x, y, p), { ease: 'linear' });
      }
      return end;
    },
    demo(cell, v, tl) {
      cell.style.background = T.white;
      NM.demoText(cell, 'جديد في نسك', { size: 0.14 }); const svg = NM.svgIn(cell);
      NM.run('sparkle', svg, { mode: v, n: v === 'trail' ? 6 : 4 }, tl, 0.3); return 1.8;
    },
  });

  // LP02 light shaft and pedestal: present one object
  NM.def('shaft', {
    family: 'Light', entries: ['LP02'], variants: ['shaft', 'pedestal'],
    defaults: { mode: 'shaft', dur: 0.3 },
    make(parts, o, tl, at) {
      const { shaft, pedestal, object } = parts;
      tl.add(at, o.dur, p => { shaft.style.opacity = p; }, { ease: 'out' });
      if (pedestal) tl.add(at + 0.1, 0.4, p => { pedestal.style.opacity = p; pedestal.style.transform = 'scaleX(' + (0.6 + 0.4 * p).toFixed(3) + ')'; }, { ease: 'out' });
      if (object) tl.add(at + 0.15, 0.6, p => { object.style.opacity = p; object.style.transform = 'translateY(' + ((1 - p) * 14).toFixed(1) + 'px)'; }, { ease: 'out' });
      return at + 0.75;
    },
    demo(cell, v, tl) {
      cell.style.background = T.ink;
      const H = cell.clientHeight, W = cell.clientWidth;
      const shaft = NM.el('div', { style: { position: 'absolute', left: '50%', top: 0, width: px(W * 0.34), marginLeft: px(-W * 0.17), height: '100%', background: 'linear-gradient(180deg,' + NM.rgba('#fff4dc', 0.38) + ',' + NM.rgba('#fff4dc', 0.04) + ' 85%)', clipPath: 'polygon(38% 0,62% 0,100% 100%,0 100%)', opacity: 0 } }, cell);
      const pedestal = v === 'pedestal' ? NM.el('div', { style: { position: 'absolute', left: '50%', bottom: '14%', width: px(W * 0.3), height: px(H * 0.08), marginLeft: px(-W * 0.15), borderRadius: '50%', background: 'radial-gradient(closest-side,' + NM.rgba('#000', 0.9) + ',transparent)', boxShadow: '0 0 0 1px ' + NM.rgba(T.gold, 0.25), opacity: 0 } }, cell) : null;
      const object = NM.el('div', { text: 'تصريح الروضة', dir: 'rtl', style: { position: 'absolute', left: '50%', bottom: '22%', width: px(W * 0.26), height: px(H * 0.44), marginLeft: px(-W * 0.13), borderRadius: '12px', background: 'linear-gradient(160deg,' + T.teal + ',' + NM.mix(T.teal, T.ink, 0.4) + ')', color: '#fff', fontFamily: T.font, fontSize: px(H * 0.065), padding: '8px', boxSizing: 'border-box', opacity: 0 } }, cell);
      NM.run('shaft', { shaft, pedestal, object }, { mode: v }, tl, 0.3); return 1.6;
    },
  });

  // LP03 comet streak: a thin light crosses the frame (a transition accent)
  NM.def('comet', {
    family: 'Light', entries: ['LP03'], variants: ['diagonal', 'arc'],
    defaults: { mode: 'diagonal', dur: 0.45, color: '#fff4dc' },
    make(svg, o, tl, at) {
      const W = svg.w, H = svg.h, d = o.mode === 'arc' ? 'M' + (W * 1.05) + ' ' + (H * 0.7) + ' Q' + (W * 0.5) + ' ' + (-H * 0.25) + ' ' + (-W * 0.05) + ' ' + (H * 0.7) : 'M' + (W * 1.05) + ' ' + (-H * 0.05) + ' L' + (-W * 0.05) + ' ' + (H * 1.05);
      const id = 'nmc' + Math.random().toString(36).slice(2, 7), grad = NM.svg('linearGradient', { id, gradientUnits: 'userSpaceOnUse', x1: 0, y1: 0, x2: 1, y2: 0 }, svg);
      NM.svg('stop', { offset: '0', 'stop-color': o.color, 'stop-opacity': 1 }, grad); NM.svg('stop', { offset: '1', 'stop-color': o.color, 'stop-opacity': 0 }, grad);
      const path = NM.svg('path', { d, fill: 'none', stroke: o.color, 'stroke-width': 2.2, 'stroke-linecap': 'round', style: 'filter:drop-shadow(0 0 6px ' + o.color + ')' }, svg);
      const L = path.getTotalLength(), tail = L * 0.28;
      path.style.strokeDasharray = tail + ' ' + (L * 2);
      tl.add(at, o.dur, p => { path.style.strokeDashoffset = (tail - (L + tail) * p).toFixed(1); path.style.opacity = p > 0 && p < 1 ? 1 : 0; }, { ease: 'inOut' });
      return at + o.dur;
    },
    demo(cell, v, tl) { cell.style.background = T.ink; NM.demoText(cell, 'التالي', { size: 0.13, color: NM.rgba('#ffffff', 0.85) }); const svg = NM.svgIn(cell); NM.run('comet', svg, { mode: v }, tl, 0.4); return 1.2; },
  });

  // LP04 glow orbs drifting in the corners (ambient light in DL colours)
  NM.def('orbs', {
    family: 'Light', entries: ['LP04'], variants: ['two-orbs', 'one-orb'],
    defaults: { mode: 'two-orbs', dur: 6, colors: [T.gold, T.teal] },
    make(orbs, o, tl, at) {
      orbs.forEach((e, i) => { const ph = i * 1.7, ax = (i % 2 ? -1 : 1); tl.add(at, o.dur, (p, raw, local) => { const t = Math.max(0, local); e.style.opacity = Math.min(1, t / 0.8); e.style.transform = 'translate(' + (ax * 14 * Math.sin(t * 0.7 + ph)).toFixed(1) + 'px,' + (10 * Math.cos(t * 0.55 + ph)).toFixed(1) + 'px)'; }, { ease: 'linear' }); });
      return at + o.dur;
    },
    demo(cell, v, tl) {
      cell.style.background = T.ink;
      const H = cell.clientHeight, list = v === 'one-orb' ? [[T.gold, '62%', '-25%']] : [[T.gold, '-18%', '-30%'], [T.teal, '58%', '40%']];
      const orbs = list.map(c => NM.el('div', { style: { position: 'absolute', left: c[1], top: c[2], width: px(H * 1.0), height: px(H * 1.0), borderRadius: '50%', background: 'radial-gradient(closest-side,' + NM.rgba(c[0], 0.55) + ',transparent)', filter: 'blur(10px)', opacity: 0 } }, cell));
      NM.text(NM.center(cell), 'مساء الخير', { fontSize: px(H * 0.13), color: '#fff', fontWeight: 300 });
      NM.run('orbs', orbs, { dur: 4 }, tl, 0); return 4;
    },
  });

  // LP05 radial glow pulse: once (or twice), never a loop
  NM.def('pulse', {
    family: 'Light', entries: ['LP05'], variants: ['once', 'twice'],
    defaults: { mode: 'once', dur: 0.8, color: T.illumination },
    make(glow, o, tl, at) {
      const n = o.mode === 'twice' ? 2 : 1;
      for (let i = 0; i < n; i++) tl.add(at + i * o.dur * 0.9, o.dur, p => { const k = Math.sin(Math.PI * p); glow.style.opacity = (k * (i ? 0.7 : 1)).toFixed(3); glow.style.transform = 'scale(' + (0.7 + 0.45 * p).toFixed(3) + ')'; }, { ease: 'out', fill: i ? 'forwards' : 'both' });
      return at + (n - 1) * o.dur * 0.9 + o.dur;
    },
    demo(cell, v, tl) {
      cell.style.background = T.white;
      const H = cell.clientHeight, c = NM.center(cell);
      const glow = NM.el('div', { style: { position: 'absolute', left: '50%', top: '50%', width: px(H * 0.9), height: px(H * 0.9), margin: px(-H * 0.45), borderRadius: '50%', background: 'radial-gradient(closest-side,' + NM.rgba(T.illumination, 0.45) + ',transparent)', opacity: 0 } }, c);
      NM.text(c, 'حان وقت الفجر', { fontSize: px(H * 0.12), position: 'relative' });
      NM.run('pulse', glow, { mode: v }, tl, 0.3); return 2;
    },
  });

  // LP06 concentric rings rippling behind a word (calm: water, sound, adhan)
  NM.def('rings', {
    family: 'Light', entries: ['LP06'], variants: ['ripple', 'still'],
    defaults: { mode: 'ripple', n: 3, every: 0.6, dur: 1.6, color: T.teal },
    make(host, o, tl, at) {
      const H = host.clientHeight, rings = [];
      for (let i = 0; i < o.n; i++) rings.push(NM.el('div', { style: { position: 'absolute', left: '50%', top: '50%', width: px(H * 0.3), height: px(H * 0.3), margin: px(-H * 0.15), borderRadius: '50%', border: '1.5px solid ' + o.color, opacity: 0 } }, host));
      if (o.mode === 'still') { rings.forEach((r, i) => tl.add(at + i * 0.12, 0.5, p => { r.style.opacity = (0.55 - i * 0.15) * p; r.style.transform = 'scale(' + (1 + i * 0.7) + ')'; }, { ease: 'out' })); return at + 0.5 + (o.n - 1) * 0.12; }
      let end = at;
      rings.forEach((r, i) => { end = tl.add(at + i * o.every, o.dur, p => { r.style.opacity = (0.7 * (1 - p)).toFixed(3); r.style.transform = 'scale(' + (1 + 2.6 * p).toFixed(3) + ')'; }, { ease: 'out', fill: 'forwards' }); });
      return end;
    },
    demo(cell, v, tl) { cell.style.background = T.white; const host = NM.box(cell); NM.demoText(cell, 'الأذان', { size: 0.13 }); NM.run('rings', host, { mode: v }, tl, 0.3); return 2.8; },
  });

  // LP07 orbit rings with dots; anything that evokes tawaf runs counter-clockwise
  NM.def('orbit', {
    family: 'Light', entries: ['LP07'], variants: ['flat', 'tilted'],
    defaults: { mode: 'tilted', dur: 5, dots: 3 },
    make(svg, o, tl, at) {
      const W = svg.w, H = svg.h, cx = W / 2, cy = H / 2, tilt = o.mode === 'tilted', rx = H * 0.42, ry = tilt ? H * 0.16 : H * 0.42;
      [1, 0.7].forEach(k => NM.svg('ellipse', { cx, cy, rx: rx * k, ry: ry * k, fill: 'none', stroke: NM.rgba(T.gold, 0.45), 'stroke-width': 1.2 }, svg));
      const dots = [];
      for (let i = 0; i < o.dots; i++) dots.push(NM.svg('circle', { r: 3.5 + (i % 2), fill: i ? T.gold : T.longing }, svg));
      tl.add(at, o.dur, (p, raw, local) => {
        const t = Math.max(0, local);
        dots.forEach((d, i) => { const k = i % 2 ? 0.7 : 1, a = -(t / o.dur) * Math.PI * 2 * (i % 2 ? 1.3 : 1) + i * 2.1; d.setAttribute('cx', (cx + Math.cos(a) * rx * k).toFixed(1)); d.setAttribute('cy', (cy + Math.sin(a) * ry * k).toFixed(1)); });   // negative angle = counter-clockwise on screen
      }, { ease: 'linear' });
      return at + o.dur;
    },
    demo(cell, v, tl) { cell.style.background = T.ink; const svg = NM.svgIn(cell); NM.svg('circle', { cx: svg.w / 2, cy: svg.h / 2, r: svg.h * 0.06, fill: T.gold }, svg); NM.run('orbit', svg, { mode: v, dur: 4 }, tl, 0); return 4; },
  });

  // LP08 brush swoosh round a word, then an icon ring (the Nusuk AI mark moment)
  NM.def('swoosh', {
    family: 'Light', entries: ['LP08'], variants: ['sweep', 'sweep-ring'],
    defaults: { mode: 'sweep', dur: 0.5, color: T.lilac },
    make(svg, o, tl, at) {
      const W = svg.w, H = svg.h, cx = W / 2, cy = H / 2, rx = W * 0.3, ry = H * 0.22;
      const d = 'M' + (cx + rx * 1.05) + ' ' + (cy - ry * 0.2) + ' C' + (cx + rx * 1.1) + ' ' + (cy + ry * 1.3) + ' ' + (cx - rx * 1.2) + ' ' + (cy + ry * 1.25) + ' ' + (cx - rx) + ' ' + cy + ' S' + (cx + rx * 0.3) + ' ' + (cy - ry * 1.4) + ' ' + (cx + rx * 0.9) + ' ' + (cy - ry * 0.9);
      const p1 = NM.svg('path', { d, fill: 'none', stroke: o.color, 'stroke-width': H * 0.035, 'stroke-linecap': 'round', opacity: 0.85 }, svg), L = NM.drawable(p1);
      tl.add(at, o.dur, p => { p1.style.strokeDashoffset = L * (1 - p); }, { ease: 'out' });
      if (o.mode !== 'sweep-ring') return at + o.dur;
      const ring = NM.svg('circle', { cx: cx + rx * 1.18, cy: cy - ry * 1.05, r: H * 0.08, fill: 'none', stroke: o.color, 'stroke-width': 3, 'stroke-linecap': 'round', transform: 'rotate(-90 ' + (cx + rx * 1.18) + ' ' + (cy - ry * 1.05) + ')' }, svg), L2 = NM.drawable(ring);
      const core = NM.svg('path', { d: NM.star4(cx + rx * 1.18, cy - ry * 1.05, H * 0.045), fill: o.color, opacity: 0 }, svg);
      tl.add(at + o.dur, 0.5, p => { ring.style.strokeDashoffset = L2 * (1 - p); core.setAttribute('opacity', NM.range(p, 0.5, 1)); }, { ease: 'out' });
      return at + o.dur + 0.5;
    },
    demo(cell, v, tl) { cell.style.background = T.white; NM.demoText(cell, 'اسأل نسك', { size: 0.15 }); const svg = NM.svgIn(cell); NM.run('swoosh', svg, { mode: v }, tl, 0.3); return 1.8; },
  });

  // LP09 bubble cloud: companions as initials, never real faces
  NM.def('bubbles', {
    family: 'Light', entries: ['LP09'], variants: ['dense', 'sparse'],
    defaults: { mode: 'sparse', dur: 4 },
    make(bubs, o, tl, at) {
      bubs.forEach((b, i) => { const ph = i * 1.3, amp = 4 + (i % 3) * 2; tl.add(at + i * 0.05, o.dur, (p, raw, local) => { const t = Math.max(0, local); b.style.opacity = Math.min(1, t / 0.4); b.style.transform = 'translate(-50%,-50%) translateY(' + (amp * Math.sin(t * 1.4 + ph)).toFixed(1) + 'px) scale(' + (0.7 + 0.3 * Math.min(1, t / 0.4)).toFixed(3) + ')'; }, { ease: 'linear' }); });
      return at + o.dur;
    },
    demo(cell, v, tl) {
      cell.style.background = T.screen;
      const W = cell.clientWidth, H = cell.clientHeight, n = v === 'dense' ? 14 : 7, rnd = NM.rng(3), cols = [T.teal, T.gold, T.rose, T.green, T.deepBlue, T.lilac, T.terracotta], letters = 'م ع س ف ن ح ل ي ر ك ه أ ب ت'.split(' '), bubs = [];
      for (let i = 0; i < n; i++) { const s = H * (0.13 + rnd() * 0.1), a = i * 2.4, r = (0.12 + 0.3 * Math.sqrt((i + 1) / n)); bubs.push(NM.el('div', { text: letters[i % letters.length], style: { position: 'absolute', left: (50 + Math.cos(a) * r * 100 * H / W * 1.6) + '%', top: (50 + Math.sin(a) * r * 100) + '%', width: px(s), height: px(s), borderRadius: '50%', background: cols[i % cols.length], color: '#fff', border: '2px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: T.font, fontSize: px(s * 0.45), opacity: 0 } }, cell)); }
      NM.run('bubbles', bubs, { dur: 3.5 }, tl, 0.1); return 3.6;
    },
  });

  // LP10 bar skyline (abstract; never an imitation of the Haram skyline)
  NM.def('skyline', {
    family: 'Light', entries: ['LP10'], variants: ['rise', 'push-through'],
    defaults: { mode: 'rise', gap: 0.06, dur: 0.4 },
    make(bars, o, tl, at) {
      let end = NM.seq(tl, bars, at, o.gap, o.dur, (b, p) => { b.style.transform = 'scaleY(' + p.toFixed(3) + ')'; }, { ease: 'out' });
      if (o.mode === 'push-through' && o.cam) { tl.add(end + 0.1, 1.1, p => { o.cam.style.transform = 'scale(' + (1 + 3.5 * p * p).toFixed(3) + ')'; o.cam.style.opacity = 1 - NM.range(p, 0.7, 1); }, { ease: 'in', fill: 'forwards' }); end += 1.2; }
      return end;
    },
    demo(cell, v, tl) {
      cell.style.background = T.ink;
      const H = cell.clientHeight, W = cell.clientWidth, cam = NM.box(cell, { transformOrigin: '50% 70%' }), rnd = NM.rng(8), bars = [], n = 16;
      for (let i = 0; i < n; i++) { const h = H * (0.2 + rnd() * 0.55), cols = [T.gold, T.teal, T.lilac]; bars.push(NM.el('div', { style: { position: 'absolute', bottom: 0, left: px(i * W / n + 2), width: px(W / n - 4), height: px(h), background: 'linear-gradient(180deg,' + NM.rgba(cols[i % 3], 0.55) + ',' + NM.rgba(cols[i % 3], 0.08) + ')', borderRadius: '4px 4px 0 0', transformOrigin: '50% 100%', transform: 'scaleY(0)' } }, cam)); }
      NM.run('skyline', bars, { mode: v, cam }, tl, 0.2); return v === 'rise' ? 1.6 : 2.8;
    },
  });

  // LP11 ball choreography: abstract explainers (a group coming together)
  NM.def('balls', {
    family: 'Light', entries: ['LP11'], variants: ['bounce', 'merge', 'rails', 'half-sun'],
    defaults: { mode: 'merge' },
    make(svg, o, tl, at) {
      const W = svg.w, H = svg.h, base = H * 0.72, r = H * 0.07;
      if (o.mode === 'half-sun') {
        const g = NM.svg('g', {}, svg), sun = NM.svg('circle', { cx: W / 2, cy: base, r: H * 0.26, fill: T.illumination }, g);
        NM.svg('rect', { x: 0, y: base, width: W, height: H - base, fill: T.ink }, svg);
        tl.add(at, 1.2, p => { sun.setAttribute('cy', (base + H * 0.3 * (1 - p)).toFixed(1)); }, { ease: 'out' });
        return at + 1.2;
      }
      if (o.mode === 'rails') {
        const balls = [0, 1, 2].map(i => { const y = H * (0.3 + i * 0.2); NM.svg('line', { x1: W * 0.12, x2: W * 0.88, y1: y, y2: y, stroke: NM.rgba('#ffffff', 0.25), 'stroke-width': 3, 'stroke-linecap': 'round' }, svg); return NM.svg('circle', { cx: W * 0.12, cy: y, r: r * 0.8, fill: [T.gold, T.teal, T.rose][i] }, svg); });
        const to = [0.7, 0.45, 0.85];
        balls.forEach((b, i) => tl.add(at + i * 0.12, 0.6, p => { b.setAttribute('cx', (W * (0.12 + (to[i] - 0.12) * p)).toFixed(1)); }, { ease: 'inOut' }));
        return at + 0.84;
      }
      const cols = [T.gold, T.teal, T.rose, T.green, T.lilac], balls = cols.map((c, i) => NM.svg('circle', { r, fill: c }, svg)), xs = cols.map((c, i) => W * (0.2 + i * 0.15));
      if (o.mode === 'bounce') {
        balls.forEach((b, i) => tl.add(at + i * 0.08, 1.2, p => { const h = Math.abs(Math.sin(p * Math.PI * 2)) * (1 - p) * H * 0.45; b.setAttribute('cx', xs[i]); b.setAttribute('cy', (base - r - h).toFixed(1)); }, { ease: 'linear' }));
        NM.svg('line', { x1: W * 0.1, x2: W * 0.9, y1: base, y2: base, stroke: NM.rgba('#ffffff', 0.3), 'stroke-width': 2 }, svg);
        return at + 1.2 + 0.32;
      }
      // merge: scattered dots ease to one point and become one
      const rnd = NM.rng(4), from = balls.map(() => [W * (0.15 + rnd() * 0.7), H * (0.15 + rnd() * 0.7)]);
      balls.forEach((b, i) => tl.add(at + i * 0.06, 0.9, p => { b.setAttribute('cx', NM.lerp(from[i][0], W / 2, p).toFixed(1)); b.setAttribute('cy', NM.lerp(from[i][1], H / 2, p).toFixed(1)); b.setAttribute('r', (r * (1 + 0.5 * NM.range(p, 0.8, 1))).toFixed(1)); b.setAttribute('opacity', i && p > 0.95 ? 0 : 1); }, { ease: 'inOut' }));
      return at + 0.24 + 0.9;
    },
    demo(cell, v, tl) { cell.style.background = T.ink; const svg = NM.svgIn(cell); NM.run('balls', svg, { mode: v }, tl, 0.3); return 1.9; },
  });

  // LP12 dot-matrix rhythm: time slots filling
  NM.def('dots', {
    family: 'Light', entries: ['LP12'], variants: ['rows', 'random'],
    defaults: { mode: 'rows', step: 0.15, fill: 0.6 },
    make(dots, o, tl, at) {
      const n = dots.length, order = dots.map((d, i) => i), rnd = NM.rng(6);
      if (o.mode === 'random') order.sort(() => rnd() - 0.5);
      const k = Math.round(n * o.fill);
      order.slice(0, k).forEach((i, s) => tl.add(at + Math.floor(s / (o.mode === 'rows' ? 1 : 2)) * o.step * 0.5, 0.2, p => { dots[i].style.background = NM.mix(T.pearl, o.on || T.ink, p); dots[i].style.transform = 'scale(' + (0.8 + 0.2 * p).toFixed(3) + ')'; }, { ease: 'out' }));
      return at + k * o.step * 0.5 + 0.2;
    },
    demo(cell, v, tl) {
      cell.style.background = T.white;
      const H = cell.clientHeight, g = NM.el('div', { dir: 'rtl', style: { position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', display: 'grid', gridTemplateColumns: 'repeat(8,' + px(H * 0.11) + ')', gap: px(H * 0.04) } }, cell), dots = [];
      for (let i = 0; i < 32; i++) dots.push(NM.el('div', { style: { width: px(H * 0.11), height: px(H * 0.11), borderRadius: '50%', background: T.pearl } }, g));
      NM.run('dots', dots, { mode: v }, tl, 0.3); return 2.4;
    },
  });
})(window.NM);
