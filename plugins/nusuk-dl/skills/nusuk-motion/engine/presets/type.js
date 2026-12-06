/* nusuk-motion · kinetic type (TY01–TY16, NU08–NU10). Arabic moves by whole words: letters join. */
(function (NM) {
  'use strict';
  const T = NM.tok, px = v => v + 'px';
  // a demo line of text sized to the cell
  NM.demoText = function (cell, str, o) {
    o = o || {};
    const c = NM.center(cell, { background: o.bg || 'transparent' });
    const e = NM.text(c, str, Object.assign({ fontSize: px(Math.round((o.size || 0.13) * cell.clientHeight)), color: o.color || T.ink, fontWeight: o.weight || 300, maxWidth: '86%' }, o.style || {}));
    return e;
  };

  // TY01 word stagger rise · TY02 baseline settle · NU09 Arabic word cascade
  NM.def('words', {
    family: 'Kinetic type', entries: ['TY01', 'TY02', 'NU09'], variants: ['rise', 'drop', 'scale-in', 'settle', 'cascade', 'blur'],
    defaults: { mode: 'rise', gap: 0.08, dur: 0.32, dist: 0.25, jitter: 0.22 },
    make(e, o, tl, at) {
      const words = NM.split.words(e), rtl = NM.isRTL(e.textContent), fs = parseFloat(getComputedStyle(e).fontSize) || 48;
      const rnd = NM.rng(o.seed || 7), jit = words.map((w, i) => (i % 2 ? 1 : -1) * (0.4 + rnd() * 0.6) * o.jitter * fs);
      if (o.mode === 'settle') {
        const end = NM.seq(tl, words, at, o.gap, 0.2, (w, p, i) => { w.style.opacity = p; w.style.transform = 'translateY(' + jit[i] + 'px)'; });
        tl.add(end, 0.45, p => words.forEach((w, i) => { w.style.transform = 'translateY(' + (jit[i] * (1 - p)) + 'px)'; }), { ease: 'out', fill: 'forwards' });
        return end + 0.45;
      }
      return NM.seq(tl, words, at, o.gap, o.dur, (w, p) => {
        w.style.opacity = p;
        const d = (1 - p) * o.dist * fs;
        if (o.mode === 'rise') w.style.transform = 'translateY(' + d + 'px)';
        else if (o.mode === 'drop') w.style.transform = 'translateY(' + (-d) + 'px)';
        else if (o.mode === 'scale-in') w.style.transform = 'scale(' + (0.86 + 0.14 * p) + ')';
        else if (o.mode === 'cascade') w.style.transform = 'translateX(' + ((rtl ? 1 : -1) * d * 1.4) + 'px)';   // enters from the reading side
        else if (o.mode === 'blur') { w.style.filter = 'blur(' + ((1 - p) * 0.25 * fs) + 'px)'; w.style.transform = 'translateY(' + d * 0.4 + 'px)'; }
      }, { ease: 'out' });
    },
    demo(cell, v, tl) {
      const ar = v === 'cascade';
      const e = NM.demoText(cell, ar ? 'احجز موعد الروضة الشريفة' : 'Book your visit to the Rawdah');
      NM.run('words', e, { mode: v }, tl, 0.3); return 2.6;
    },
  });

  // TY03 typewriter with caret (also the word-by-word and streamed variants)
  NM.def('type', {
    family: 'Kinetic type', entries: ['TY03'], variants: ['line-caret', 'block-caret', 'words', 'stream'],
    defaults: { cps: 30, caret: 'line', color: T.illumination, blinks: 2 },
    make(e, o, tl, at) {
      const full = o.text || e.textContent, rtl = NM.isRTL(full);
      e.textContent = '';
      const txt = NM.el('span', {}, e), car = NM.el('span', { style: { display: 'inline-block', width: o.caret === 'block' ? '0.55em' : '0.07em', height: '1.05em', verticalAlign: '-0.15em', background: o.color, marginInlineStart: '0.06em', borderRadius: '1px' } }, e);
      if (o.caret === 'none') car.style.display = 'none';
      const units = o.mode === 'words' ? full.split(/(\s+)/) : (o.mode === 'stream' ? full.split(/(\s+)/) : (rtl ? full.split(/(\s+)/) : Array.from(full)));   // Arabic types word by word: letters must join
      const per = o.mode === 'stream' ? 1 / 12 : (o.mode === 'words' || rtl ? 0.16 : 1 / o.cps);
      const dur = units.length * per;
      tl.add(at, dur, p => { const n = Math.round(p * units.length); txt.textContent = units.slice(0, n).join(''); }, { ease: 'linear' });
      // caret blinks twice after typing, then leaves (no blinking at rest, M8)
      tl.add(at, dur + o.blinks * 0.53 + 0.1, (p, r, l) => { const after = l - dur; car.style.opacity = l < 0 ? 1 : (after < 0 ? 1 : (after > o.blinks * 0.53 ? 0 : (Math.floor(after / 0.265) % 2 ? 0 : 1))); }, { ease: 'linear' });
      return at + dur + o.blinks * 0.53;
    },
    demo(cell, v, tl) {
      const ar = v === 'words';
      const e = NM.demoText(cell, ar ? 'متى موعد الروضة القادم؟' : (v === 'stream' ? 'Gates open at 2:00 am. Arrive ten minutes early and keep your permit ready.' : 'Search services'), { size: v === 'stream' ? 0.075 : 0.12 });
      NM.run('type', e, { caret: v === 'block-caret' ? 'block' : 'line', mode: v === 'words' ? 'words' : (v === 'stream' ? 'stream' : 'chars') }, tl, 0.3); return 3.4;
    },
  });

  // TY04 word append / prepend / replace: the new word opens its own space, so a centred line re-centres
  NM.def('append', {
    family: 'Kinetic type', entries: ['TY04'], variants: ['append', 'prepend', 'replace'],
    defaults: { mode: 'append', dur: 0.32 },
    make(e, o, tl, at) {
      const base = e.textContent, word = o.word || '', rtl = NM.isRTL(base + word);
      e.textContent = '';
      const span = t => NM.el('span', { text: t, style: { display: 'inline-block', whiteSpace: 'pre', overflow: 'hidden', verticalAlign: 'top' } });
      const A = span(base), B = span(o.mode === 'prepend' ? word + ' ' : (o.mode === 'replace' ? word : ' ' + word));
      if (o.mode === 'prepend') { e.appendChild(B); e.appendChild(A); } else { e.appendChild(A); e.appendChild(B); }
      const bw = B.scrollWidth, aw = A.scrollWidth, from = (rtl ? -1 : 1) * 0.25 * bw;
      tl.add(at, o.dur, p => {
        B.style.maxWidth = (bw * p) + 'px'; B.style.opacity = p; B.style.transform = 'translateX(' + (from * (1 - p)) + 'px)';
        if (o.mode === 'replace') { A.style.maxWidth = (aw * (1 - p)) + 'px'; A.style.opacity = 1 - p; }
      }, { ease: 'inOut' });
      return at + o.dur;
    },
    demo(cell, v, tl) {
      const e = NM.demoText(cell, v === 'prepend' ? 'الروضة الشريفة' : (v === 'replace' ? 'احجز الآن' : 'احجز الروضة'));
      NM.run('append', e, { mode: v, word: v === 'prepend' ? 'احجز' : (v === 'replace' ? 'بخطوتين' : 'بسهولة') }, tl, 0.8); return 2.2;
    },
  });

  // TY05 word gap close / open
  NM.def('gap', {
    family: 'Kinetic type', entries: ['TY05'], variants: ['close', 'open'],
    defaults: { mode: 'close', dur: 0.55, from: 0.9 },
    make(e, o, tl, at) {
      const words = NM.split.words(e);
      const g0 = o.mode === 'close' ? o.from : 0, g1 = o.mode === 'close' ? 0 : o.from * 0.6;
      tl.add(at, o.dur, p => { e.style.wordSpacing = (g0 + (g1 - g0) * p) + 'em'; words.forEach(w => { w.style.opacity = Math.min(1, 0.2 + p * 1.6); }); }, { ease: 'out' });
      return at + o.dur;
    },
    demo(cell, v, tl) { const e = NM.demoText(cell, 'now on Nusuk'); NM.run('gap', e, { mode: v }, tl, 0.3); return 1.8; },
  });

  // TY06 blur in / out (films only; in-app text uses a 250 ms fade)
  NM.def('blur', {
    family: 'Kinetic type', entries: ['TY06'], variants: ['in', 'out', 'in-scale'],
    defaults: { mode: 'in', dur: 0.7, amount: 0.35 },
    make(e, o, tl, at) {
      const fs = parseFloat(getComputedStyle(e).fontSize) || 48, out = o.mode === 'out';
      tl.add(at, out ? 0.35 : o.dur, p => { const q = out ? 1 - p : p; e.style.opacity = q; e.style.filter = 'blur(' + ((1 - q) * o.amount * fs) + 'px)'; if (o.mode === 'in-scale') e.style.transform = 'scale(' + (1.06 - 0.06 * q) + ')'; }, { ease: out ? 'in' : 'out', fill: out ? 'forwards' : 'both' });
      return at + (out ? 0.35 : o.dur);
    },
    demo(cell, v, tl) { const e = NM.demoText(cell, 'رافقك في كل خطوة'); NM.run('blur', e, { mode: v }, tl, v === 'out' ? 0.9 : 0.3); return 2; },
  });

  // TY07 highlight box: marker sweep, pill on a word, underline draw (RTL sweeps from the right)
  NM.def('highlight', {
    family: 'Kinetic type', entries: ['TY07'], variants: ['marker', 'pill', 'underline'],
    defaults: { mode: 'marker', color: T.longing, word: -1, dur: 0.45 },
    make(e, o, tl, at) {
      const words = NM.split.words(e), rtl = NM.isRTL(e.textContent), idx = o.word < 0 ? words.length - 1 : o.word, w = words[idx];
      w.style.position = 'relative'; w.style.zIndex = 0;
      const bg = NM.el('span', { style: { position: 'absolute', zIndex: -1, left: '-0.18em', right: '-0.18em', top: o.mode === 'underline' ? '92%' : '6%', bottom: o.mode === 'underline' ? '-4%' : '0%', background: o.color, borderRadius: o.mode === 'pill' ? '0.4em' : '0.08em', transformOrigin: rtl ? '100% 50%' : '0 50%' } }, w);
      tl.add(at, o.dur, p => { bg.style.transform = o.mode === 'pill' ? 'scale(' + (0.6 + 0.4 * p) + ')' : 'scaleX(' + p + ')'; bg.style.opacity = o.mode === 'pill' ? p : 1; if (o.mode === 'pill') w.style.color = p > 0.5 ? '#fff' : ''; }, { ease: 'out' });
      return at + o.dur;
    },
    demo(cell, v, tl) { const e = NM.demoText(cell, 'Pick the gate that suits you'); NM.run('highlight', e, { mode: v, word: 3, color: v === 'pill' ? T.green : T.longing }, tl, 0.6); return 2; },
  });

  // TY08 number count-up / count-down / live tick / replayed values (digits 0–9)
  NM.def('count', {
    family: 'Kinetic type', entries: ['TY08'], variants: ['up', 'down', 'tick', 'replay'],
    defaults: { mode: 'up', from: 0, to: 100, dur: 1.2, decimals: 0, prefix: '', suffix: '' },
    make(e, o, tl, at) {
      e.style.fontVariantNumeric = 'tabular-nums';
      const fmt = v => NM.num(v, o);
      if (o.mode === 'tick' || o.mode === 'replay') {
        const rnd = NM.rng(o.seed || 3), steps = Math.max(4, Math.round(o.dur / (o.mode === 'tick' ? 0.4 : 0.18))), vals = [o.from];
        for (let i = 1; i <= steps; i++) vals.push(vals[i - 1] + (rnd() - (o.mode === 'tick' ? 0.42 : 0.5)) * (o.step || Math.abs(o.to - o.from) / 6 || 1));
        tl.add(at, o.dur, p => { e.textContent = fmt(vals[Math.min(steps, Math.floor(p * steps))]); }, { ease: 'linear' });
      } else {
        const a = o.mode === 'down' ? o.to : o.from, b = o.mode === 'down' ? o.from : o.to;
        tl.add(at, o.dur, p => { e.textContent = fmt(a + (b - a) * p); }, { ease: 'out' });
      }
      return at + o.dur;
    },
    demo(cell, v, tl) {
      const e = NM.demoText(cell, '0', { size: 0.22, weight: 300 });
      const o = { up: { from: 0, to: 7, suffix: ' / 7' }, down: { from: 0, to: 30, suffix: ' min' }, tick: { from: 64, to: 72, step: 3, suffix: '%', dur: 2.4 }, replay: { from: 120, to: 140, step: 6, dur: 2.4 } }[v];
      NM.run('count', e, Object.assign({ mode: v }, o), tl, 0.3); return 3;
    },
  });

  // TY10 line by line build
  NM.def('lines', {
    family: 'Kinetic type', entries: ['TY10'], variants: ['slide-up', 'from-side', 'mask'],
    defaults: { mode: 'slide-up', gap: 0.2, dur: 0.4 },
    make(e, o, tl, at) {
      const rtl = NM.isRTL(e.textContent), lines = (o.lines || e.textContent.split('\n'));
      e.textContent = '';
      const fs = parseFloat(getComputedStyle(e).fontSize) || 48;
      const rows = lines.map(l => { const r = NM.el('div', { style: { overflow: o.mode === 'mask' ? 'hidden' : 'visible' } }, e); return NM.el('div', { text: l, style: { display: 'inline-block' } }, r); });
      return NM.seq(tl, rows, at, o.gap, o.dur, (r, p) => {
        if (o.mode === 'mask') r.style.transform = 'translateY(' + ((1 - p) * 1.1 * fs) + 'px)';
        else { r.style.opacity = p; r.style.transform = o.mode === 'from-side' ? 'translateX(' + ((1 - p) * (rtl ? 1 : -1) * 0.6 * fs) + 'px)' : 'translateY(' + ((1 - p) * 0.4 * fs) + 'px)'; }
      }, { ease: 'out' });
    },
    demo(cell, v, tl) { const e = NM.demoText(cell, 'رحلتك\nتبدأ من هنا', { size: 0.14, weight: 400 }); NM.run('lines', e, { mode: v }, tl, 0.3); return 2; },
  });

  // TY11 word roll (vertical slot carousel)
  NM.def('roll', {
    family: 'Kinetic type', entries: ['TY11'], variants: ['up', 'down', 'icons'],
    defaults: { mode: 'up', step: 0.4, hold: 0.45 },
    make(e, o, tl, at) {
      const items = o.items || ['Rawdah', 'Golf carts', 'Hotels', 'and more'];
      const fs = parseFloat(getComputedStyle(e).fontSize) || 48, lh = fs * 1.5;
      e.textContent = ''; NM.css(e, { position: 'relative', height: (lh * 3) + 'px', overflow: 'hidden', width: '100%' });
      const col = NM.el('div', { style: { position: 'absolute', left: 0, right: 0, top: lh + 'px' } }, e);
      const els = items.map(t => NM.el('div', { text: t, dir: NM.isRTL(t) ? 'rtl' : 'ltr', style: { height: lh + 'px', lineHeight: lh + 'px', textAlign: 'center' } }, col));
      if (o.mode === 'icons') els.forEach(x => { const d = NM.el('span', { style: { display: 'inline-block', width: '0.6em', height: '0.6em', borderRadius: '50%', background: T.gold, marginInline: '0.3em', verticalAlign: 'middle' } }); x.prepend(d); });
      const dir = o.mode === 'down' ? -1 : 1, n = items.length - 1, per = o.step + o.hold;
      const place = pos => { col.style.transform = 'translateY(' + (-dir * pos * lh) + 'px)'; els.forEach((x, i) => { const d = Math.abs(i - pos); x.style.opacity = Math.max(0.12, 1 - d * 0.75); x.style.filter = 'blur(' + Math.min(6, d * 5) + 'px)'; }); };
      if (o.mode === 'down') { col.style.top = 'auto'; col.style.bottom = lh + 'px'; els.reverse().forEach(x => col.appendChild(x)); els.reverse(); }
      tl.add(at, 1e-3, () => place(0));
      for (let i = 0; i < n; i++) tl.add(at + o.hold + i * per, o.step, p => place(i + p), { ease: 'inOut', fill: 'forwards' });
      return at + o.hold + n * per;
    },
    demo(cell, v, tl) { const e = NM.demoText(cell, '', { size: 0.1 }); NM.run('roll', e, { mode: v, items: ['الروضة الشريفة', 'عربات العمرة', 'الفنادق', 'والمزيد'] }, tl, 0.2); return 3.6; },
  });

  // TY12 media inside a sentence: the word gap opens and a picture slides in
  NM.def('inlineMedia', {
    family: 'Kinetic type', entries: ['TY12'], variants: ['thumb', 'strip', 'icon'],
    defaults: { mode: 'thumb', after: 0, dur: 0.35 },
    make(e, o, tl, at) {
      const words = NM.split.words(e), fs = parseFloat(getComputedStyle(e).fontSize) || 48;
      const w = o.mode === 'strip' ? 3.2 * fs : (o.mode === 'icon' ? 1.1 * fs : 1.8 * fs);
      const slot = NM.el('span', { style: { display: 'inline-block', width: 0, height: (0.95 * fs) + 'px', verticalAlign: '-0.18em', borderRadius: (0.22 * fs) + 'px', overflow: 'hidden', background: o.media || 'linear-gradient(135deg,' + T.teal + ',' + T.green + ')', marginInline: '0.12em' } });
      words[Math.min(o.after, words.length - 1)].after(slot);
      if (o.src) NM.el('img', { src: o.src, style: { width: '100%', height: '100%', objectFit: 'cover' } }, slot);
      tl.add(at, o.dur, p => { slot.style.width = (w * p) + 'px'; }, { ease: 'inOut' });
      tl.add(at + o.dur * 0.6, o.dur, p => { slot.style.transform = 'scale(' + (0.7 + 0.3 * p) + ')'; slot.style.opacity = p; }, { ease: 'out' });
      return at + o.dur * 1.6;
    },
    demo(cell, v, tl) { const e = NM.demoText(cell, 'احجز بخطوات قليلة'); NM.run('inlineMedia', e, { mode: v, after: 0 }, tl, 0.5); return 2; },
  });

  // TY13 weight morph (Light ↔ Regular only: DL-38 has no Medium or SemiBold)
  NM.def('weight', {
    family: 'Kinetic type', entries: ['TY13'], variants: ['light-regular', 'colour'],
    defaults: { mode: 'light-regular', beats: 3, beat: 0.35 },
    make(e, o, tl, at) {
      for (let i = 0; i < o.beats; i++) tl.add(at + i * o.beat, 0.01, () => { const on = i % 2 === 0; if (o.mode === 'colour') e.style.color = on ? T.illumination : T.ink; else e.style.fontWeight = on ? 400 : 300; }, { fill: 'forwards' });
      tl.add(at + o.beats * o.beat, 0.01, () => { e.style.fontWeight = 300; e.style.color = T.ink; }, { fill: 'forwards' });
      return at + o.beats * o.beat;
    },
    demo(cell, v, tl) { const e = NM.demoText(cell, 'نُسك'); e.style.fontSize = Math.round(cell.clientHeight * 0.3) + 'px'; NM.run('weight', e, { mode: v }, tl, 0.3); return 2; },
  });

  // TY14 gradient sweep through letters (Illumination gold, once)
  NM.def('sweep', {
    family: 'Kinetic type', entries: ['TY14'], variants: ['ltr', 'rtl'],
    defaults: { dir: 'auto', dur: 1.5, base: T.ink, light: T.gold },
    make(e, o, tl, at) {
      const rtl = o.dir === 'rtl' || (o.dir === 'auto' && NM.isRTL(e.textContent));
      NM.css(e, { backgroundImage: 'linear-gradient(100deg,' + o.base + ' 35%,' + o.light + ' 50%,' + o.base + ' 65%)', backgroundSize: '300% 100%', webkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' });
      tl.add(at, o.dur, p => { const x = rtl ? p * 100 : 100 - p * 100; e.style.backgroundPosition = x + '% 0'; }, { ease: 'inOut' });
      return at + o.dur;
    },
    demo(cell, v, tl) { const e = NM.demoText(cell, v === 'rtl' ? 'نُسك' : 'Nusuk', { size: 0.3, weight: 400 }); NM.run('sweep', e, { dir: v }, tl, 0.3); return 2.2; },
  });

  // TY15 giant word with slow push
  NM.def('giant', {
    family: 'Kinetic type', entries: ['TY15'], variants: ['push-in', 'push-out', 'blur-arrive'],
    defaults: { mode: 'push-in', dur: 1.8 },
    make(e, o, tl, at) {
      if (o.mode === 'blur-arrive') { tl.add(at, 0.45, p => { e.style.opacity = p; e.style.filter = 'blur(' + ((1 - p) * 30) + 'px)'; e.style.transform = 'translateX(' + ((1 - p) * -60) + 'px) scale(1.02)'; }, { ease: 'out' }); }
      tl.add(at, o.dur, p => { const s = o.mode === 'push-out' ? 1.08 - 0.08 * p : 1 + 0.06 * p; if (o.mode !== 'blur-arrive') { e.style.opacity = Math.min(1, p * 5); } e.style.transform = 'scale(' + s + ')'; }, { ease: 'linear' });
      return at + o.dur;
    },
    demo(cell, v, tl) { const e = NM.demoText(cell, 'اكتشف', { size: 0.42, weight: 400 }); NM.run('giant', e, { mode: v }, tl, 0.2); return 2.2; },
  });

  // TY16 text with connector · TR07 crosshair converge
  NM.def('connector', {
    family: 'Kinetic type', entries: ['TY16', 'TR07'], variants: ['arrow', 'crosshair'],
    defaults: { mode: 'arrow', dur: 0.5, color: T.illumination },
    make(e, o, tl, at) {
      const host = e.parentNode, r = () => e.getBoundingClientRect();
      const svg = NM.svg('svg', { style: 'position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none' }, host);
      const H = host.clientHeight, W = host.clientWidth, rtl = NM.isRTL(e.textContent);
      if (o.mode === 'arrow') {
        const y = H / 2, x0 = rtl ? W * 0.5 - e.offsetWidth / 2 - 12 : W * 0.5 + e.offsetWidth / 2 + 12, x1 = rtl ? x0 - W * 0.18 : x0 + W * 0.18;
        const ln = NM.svg('line', { x1: x0, y1: y, x2: x0, y2: y, stroke: o.color, 'stroke-width': 3, 'stroke-linecap': 'round' }, svg), dot = NM.svg('circle', { cx: x0, cy: y, r: 7, fill: o.color }, svg);
        tl.add(at, o.dur, p => { const x = x0 + (x1 - x0) * p; ln.setAttribute('x2', x); dot.setAttribute('cx', x); dot.setAttribute('opacity', p); }, { ease: 'out' });
      } else {
        const cx = W / 2, cy = H / 2, s = Math.min(W, H) * 0.42, mk = (x1, y1, x2, y2) => ({ l: NM.svg('line', { stroke: o.color, 'stroke-width': 2 }, svg), d: NM.svg('circle', { r: 6, fill: T.terracotta }, svg), x1, y1, x2, y2 });
        const ls = [mk(cx - s * 1.4, cy - e.offsetHeight * 0.7, cx + s * 1.4, cy - e.offsetHeight * 0.7), mk(cx + s * 1.4, cy + e.offsetHeight * 0.7, cx - s * 1.4, cy + e.offsetHeight * 0.7), mk(cx - e.offsetWidth * 0.62, cy - s, cx - e.offsetWidth * 0.62, cy + s), mk(cx + e.offsetWidth * 0.62, cy + s, cx + e.offsetWidth * 0.62, cy - s)];
        tl.add(at, o.dur, p => ls.forEach(L => { const x = L.x1 + (L.x2 - L.x1) * p, y = L.y1 + (L.y2 - L.y1) * p; L.l.setAttribute('x1', L.x1); L.l.setAttribute('y1', L.y1); L.l.setAttribute('x2', x); L.l.setAttribute('y2', y); L.d.setAttribute('cx', x); L.d.setAttribute('cy', y); }), { ease: 'out' });
      }
      return at + o.dur;
    },
    demo(cell, v, tl) { cell.style.position = 'relative'; const e = NM.demoText(cell, v === 'arrow' ? 'تابع' : 'your group', { size: 0.12 }); NM.run('connector', e, { mode: v }, tl, 0.4); return 1.8; },
  });

  // NU10 bilingual swap: Arabic and English share one baseline
  NM.def('swap', {
    family: 'Nusuk additions', entries: ['NU10'], variants: ['ar-en', 'en-ar'],
    defaults: { dur: 0.45, hold: 0.9 },
    make(e, o, tl, at) {
      const a = o.a || 'أهلًا بك في نسك', b = o.b || 'Welcome to Nusuk', fs = parseFloat(getComputedStyle(e).fontSize) || 48;
      e.textContent = ''; NM.css(e, { position: 'relative', height: (fs * 1.4) + 'px', overflow: 'hidden', width: '100%' });
      const A = NM.el('div', { text: a, dir: NM.isRTL(a) ? 'rtl' : 'ltr', style: { position: 'absolute', inset: 0, textAlign: 'center' } }, e), B = NM.el('div', { text: b, dir: NM.isRTL(b) ? 'rtl' : 'ltr', style: { position: 'absolute', inset: 0, textAlign: 'center' } }, e);
      tl.add(at + o.hold, o.dur, p => { A.style.transform = 'translateY(' + (-p * 1.2 * fs) + 'px)'; A.style.opacity = 1 - p; B.style.transform = 'translateY(' + ((1 - p) * 1.2 * fs) + 'px)'; B.style.opacity = p; }, { ease: 'inOut' });
      return at + o.hold + o.dur;
    },
    demo(cell, v, tl) { const e = NM.demoText(cell, '', { size: 0.12 }); NM.run('swap', e, v === 'en-ar' ? { a: 'Welcome to Nusuk', b: 'أهلًا بك في نسك' } : {}, tl, 0); return 2.4; },
  });

  // NU08 calligraphy stroke: an Arabic word draws its outline, then fills
  NM.def('calligraphy', {
    family: 'Nusuk additions', entries: ['NU08'], variants: ['stroke-fill', 'stroke'],
    defaults: { mode: 'stroke-fill', dur: 1.6, color: T.ink, weight: 400 },
    make(e, o, tl, at) {
      const word = o.text || e.textContent || 'لبيك', fs = parseFloat(getComputedStyle(e).fontSize) || 120;
      e.textContent = '';
      const W = Math.max(e.clientWidth, fs * word.length * 0.9), H = fs * 1.6;
      const svg = NM.svg('svg', { width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, style: 'overflow:visible' }, e);
      const t = NM.svg('text', { x: W / 2, y: H * 0.68, 'text-anchor': 'middle', direction: 'rtl', 'font-family': NM.tok.font, 'font-weight': o.weight, 'font-size': fs, fill: o.color, 'fill-opacity': 0, stroke: o.color, 'stroke-width': Math.max(1.5, fs / 60), 'stroke-dasharray': '2400', 'stroke-dashoffset': '2400' }, svg);
      t.textContent = word;
      tl.add(at, o.dur, p => t.setAttribute('stroke-dashoffset', 2400 * (1 - p)), { ease: 'inOut' });
      if (o.mode === 'stroke-fill') tl.add(at + o.dur * 0.85, 0.35, p => { t.setAttribute('fill-opacity', p); t.setAttribute('stroke-opacity', 1 - p * 0.6); }, { ease: 'out' });
      return at + o.dur + 0.3;
    },
    demo(cell, v, tl) { const c = NM.center(cell); const e = NM.el('div', { style: { fontSize: Math.round(cell.clientHeight * 0.34) + 'px', width: '80%', display: 'flex', justifyContent: 'center' } }, c); NM.run('calligraphy', e, { mode: v, text: 'لبيك' }, tl, 0.2); return 2.6; },
  });
})(window.NM);
