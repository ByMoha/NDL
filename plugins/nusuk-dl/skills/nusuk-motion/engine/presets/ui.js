/* nusuk-motion · UI choreography (UI01–UI19, CA08). In films these presets drive real DL components;
   the demos draw token-styled stand-ins so the gallery runs without the library. */
(function (NM) {
  'use strict';
  const T = NM.tok, px = v => Math.round(v) + 'px';
  // token-styled stand-ins for demos
  const U = NM.ui = {
    card(parent, s) { return NM.el('div', { style: Object.assign({ background: T.white, borderRadius: '18px', boxShadow: '0 6px 24px rgba(7,8,8,0.08)', padding: '14px', boxSizing: 'border-box', fontFamily: T.font, color: T.ink }, s || {}) }, parent); },
    btn(parent, label, s) { return NM.el('div', { text: label, dir: NM.isRTL(label) ? 'rtl' : 'ltr', style: Object.assign({ background: T.ink, color: '#fff', borderRadius: '999px', padding: '0 22px', height: '44px', lineHeight: '44px', textAlign: 'center', fontFamily: T.font, fontWeight: 400, fontSize: '15px', whiteSpace: 'nowrap', position: 'relative', overflow: 'hidden' }, s || {}) }, parent); },
    chip(parent, label, on) { return NM.el('div', { text: label, style: { display: 'inline-block', padding: '0 14px', height: '34px', lineHeight: '34px', borderRadius: '999px', border: '1px solid ' + T.mist, background: on ? T.ink : T.white, color: on ? '#fff' : T.ink, fontFamily: T.font, fontSize: '14px', marginInline: '4px' } }, parent); },
    row(parent, label, s) { return NM.el('div', { text: label, dir: NM.isRTL(label) ? 'rtl' : 'ltr', style: Object.assign({ height: '40px', lineHeight: '40px', padding: '0 12px', borderRadius: '12px', fontFamily: T.font, fontSize: '15px', color: T.ink, position: 'relative' }, s || {}) }, parent); },
    stage(cell, bg) { cell.style.background = bg || T.screen; return NM.center(cell); },
  };

  // UI01 dropdown open + option walk + choose
  NM.def('dropdown', {
    family: 'UI choreography', entries: ['UI01'], variants: ['open', 'walk', 'choose'],
    defaults: { mode: 'choose', choose: 2, open: 0.25, step: 0.3 },
    make(list, o, tl, at) {
      const rows = Array.from(list.children), hl = NM.el('div', { style: { position: 'absolute', left: '6px', right: '6px', height: px(rows[0].offsetHeight), top: px(rows[0].offsetTop), borderRadius: '12px', background: T.ivory, zIndex: 0, opacity: 0 } }, list);
      rows.forEach(r => { r.style.position = 'relative'; r.style.zIndex = 1; });
      list.style.transformOrigin = '50% 0';
      tl.add(at, o.open, p => { list.style.opacity = p; list.style.transform = 'translateY(' + ((1 - p) * -8) + 'px) scaleY(' + (0.92 + 0.08 * p) + ')'; }, { ease: 'out' });
      if (o.mode === 'open') return at + o.open;
      let t = at + o.open + 0.15;
      tl.add(t, 0.15, p => { hl.style.opacity = p; }, { ease: 'out' });
      for (let i = 1; i <= o.choose; i++) { const a = rows[i - 1].offsetTop, b = rows[i].offsetTop; tl.add(t + (i - 1) * o.step, o.step * 0.8, p => { hl.style.top = px(a + (b - a) * p); }, { ease: 'inOut', fill: 'forwards' }); }
      t += o.choose * o.step;
      if (o.mode === 'choose') {
        const ck = NM.el('div', { text: '✓', style: { position: 'absolute', insetInlineEnd: '14px', top: '50%', transform: 'translateY(-50%)', color: T.illumination, fontWeight: 400, opacity: 0 } }, rows[o.choose]);
        tl.add(t, 0.15, p => { ck.style.opacity = p; ck.style.transform = 'translateY(-50%) scale(' + (0.6 + 0.4 * p) + ')'; }, { ease: 'out' });
        tl.add(t + 0.35, 0.25, p => { list.style.opacity = 1 - p; }, { ease: 'in', fill: 'forwards' });
        t += 0.6;
      }
      return t;
    },
    demo(cell, v, tl) {
      const c = U.stage(cell), card = U.card(c, { width: '62%', padding: '6px', position: 'relative' });
      ['العربية', 'English', 'Français', 'Bahasa'].forEach(l => U.row(card, l));
      NM.run('dropdown', card, { mode: v, choose: 2 }, tl, 0.3); return 2.4;
    },
  });

  // UI02 chip select
  NM.def('chips', {
    family: 'UI choreography', entries: ['UI02'], variants: ['single', 'value'],
    defaults: { pick: 2, dur: 0.15 },
    make(chips, o, tl, at) {
      const target = chips[o.pick];
      tl.add(at, o.dur, p => { target.style.background = NM.mix(T.white, T.ink, p); target.style.color = p > 0.5 ? '#fff' : T.ink; target.style.transform = 'scale(' + (1 - 0.04 * Math.sin(Math.PI * p)) + ')'; }, { ease: 'out' });
      if (o.value) NM.run('count', o.value, { from: o.from || 0, to: o.to || 1, dur: 0.5, suffix: o.suffix || '' }, tl, at);
      return at + Math.max(o.dur, o.value ? 0.5 : 0);
    },
    demo(cell, v, tl) {
      const c = U.stage(cell), row = NM.el('div', { dir: 'rtl' }, c), chips = ['1', '2', '3', '4'].map(n => U.chip(row, n + ' ' + (n === '1' ? 'شخص' : 'أشخاص')));
      let val = null; if (v === 'value') val = NM.text(c, '0', { fontSize: '28px', marginTop: '14px' });
      NM.run('chips', chips, { pick: 2, value: val, from: 0, to: 3, suffix: ' / 4' }, tl, 0.6); return 1.6;
    },
  });

  // UI03 enable sweep: one light sweep, then solid (no resting shimmer, M8)
  NM.def('enable', {
    family: 'UI choreography', entries: ['UI03'], variants: ['sweep-fill', 'fill'],
    defaults: { mode: 'sweep-fill', sweep: 0.4, fill: 0.15, color: T.ink },
    make(b, o, tl, at) {
      b.style.background = T.mist; b.style.color = T.smoke;
      let t = at;
      if (o.mode === 'sweep-fill') {
        const sh = NM.el('div', { style: { position: 'absolute', top: 0, bottom: 0, width: '40%', background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.75),transparent)', left: '-40%' } }, b);
        tl.add(t, o.sweep, p => { sh.style.left = (-40 + 140 * p) + '%'; }, { ease: 'inOut' }); t += o.sweep;
      }
      tl.add(t, o.fill, p => { b.style.background = NM.mix(T.mist, o.color, p); b.style.color = NM.mix(T.smoke, '#ffffff', p); }, { ease: 'out' });
      return t + o.fill;
    },
    demo(cell, v, tl) { const c = U.stage(cell), b = U.btn(c, 'حفظ', { width: '56%' }); NM.run('enable', b, { mode: v }, tl, 0.5); return 1.8; },
  });

  // UI04 CTA press (1 → 0.96 → 1); press-zoom also moves a camera element
  NM.def('press', {
    family: 'UI choreography', entries: ['UI04'], variants: ['press', 'press-zoom'],
    defaults: { mode: 'press', dur: 0.2 },
    make(b, o, tl, at) {
      if (o.mode === 'press-zoom' && o.camera) tl.add(at - 0.5, 0.5, p => { o.camera.style.transform = 'scale(' + (1 + 0.35 * p) + ')'; }, { ease: 'inOut' });
      tl.add(at, o.dur, p => { b.style.transform = 'scale(' + (1 - 0.04 * Math.sin(Math.PI * p)) + ')'; b.style.filter = 'brightness(' + (1 - 0.12 * Math.sin(Math.PI * p)) + ')'; }, { ease: 'linear' });
      return at + o.dur;
    },
    demo(cell, v, tl) { const cam = NM.box(cell), c = U.stage(cam), b = U.btn(c, 'احجز الآن', { width: '56%', background: T.illumination }); NM.run('press', b, { mode: v, camera: cam }, tl, 0.9); return 1.6; },
  });

  // UI05 button becomes the screen
  NM.def('expand', {
    family: 'UI choreography', entries: ['UI05'], variants: ['grow', 'grow-shift'],
    defaults: { mode: 'grow', dur: 0.5, to: null },
    make(b, o, tl, at) {
      const host = o.host || b.parentNode, hr = host.getBoundingClientRect(), br = b.getBoundingClientRect(), sc = (host.offsetWidth / hr.width) || 1;
      const x = (br.left - hr.left) * sc, y = (br.top - hr.top) * sc, w = br.width * sc, h = br.height * sc, W = host.offsetWidth, H = host.offsetHeight;
      const col = getComputedStyle(b).backgroundColor;
      const ov = NM.el('div', { style: { position: 'absolute', zIndex: 40, left: px(x), top: px(y), width: px(w), height: px(h), borderRadius: getComputedStyle(b).borderRadius, background: col, opacity: 0 } }, host);
      tl.add(at, o.dur, p => {
        ov.style.opacity = 1; ov.style.left = px(x * (1 - p)); ov.style.top = px(y * (1 - p)); ov.style.width = px(w + (W - w) * p); ov.style.height = px(h + (H - h) * p);
        ov.style.borderRadius = px(Math.min(h / 2, 999) * (1 - p));
        if (o.mode === 'grow-shift') ov.style.background = NM.mix(T.illumination, o.to || T.ink, p);
      }, { ease: 'inOut' });
      return at + o.dur;
    },
    demo(cell, v, tl) { cell.style.position = 'relative'; const c = U.stage(cell), b = U.btn(c, 'تأكيد الحجز', { width: '56%', background: T.illumination }); NM.run('expand', b, { mode: v, host: cell }, tl, 0.6); return 1.6; },
  });

  // UI06 tab underline slide (≈350 ms ease-out, measured; in-app 250 ms)
  NM.def('tabs', {
    family: 'UI choreography', entries: ['UI06'], variants: ['underline', 'pill'],
    defaults: { mode: 'underline', to: 2, dur: 0.35 },
    make(bar, o, tl, at) {
      const tabs = Array.from(bar.children); bar.style.position = 'relative';
      const ind = NM.el('div', { style: { position: 'absolute', zIndex: 0, borderRadius: o.mode === 'pill' ? '999px' : '2px', background: o.mode === 'pill' ? T.ink : T.illumination } }, bar);
      tabs.forEach(t => { t.style.position = 'relative'; t.style.zIndex = 1; t.style.background = 'transparent'; t.style.border = 'none'; });
      const geo = t => ({ x: t.offsetLeft, w: t.offsetWidth });
      const A = geo(tabs[o.from || 0]), B = geo(tabs[o.to]);
      const place = (g, p) => { if (o.mode === 'pill') NM.css(ind, { left: px(g.x), width: px(g.w), top: '0', height: '100%' }); else NM.css(ind, { left: px(g.x + g.w * 0.2), width: px(g.w * 0.6), bottom: '-4px', height: '3px' }); };
      tl.add(at, o.dur, p => { place({ x: A.x + (B.x - A.x) * p, w: A.w + (B.w - A.w) * p }); tabs.forEach((t, i) => { const on = i === o.to ? p : (i === (o.from || 0) ? 1 - p : 0); t.style.opacity = 0.45 + 0.55 * on; t.style.color = o.mode === 'pill' && on > 0.5 ? '#fff' : T.ink; }); }, { ease: 'out' });
      return at + o.dur;
    },
    demo(cell, v, tl) { const c = U.stage(cell), bar = NM.el('div', { dir: 'rtl', style: { display: 'flex', gap: '6px' } }, c); ['اليوم', 'رحلتي', 'المتجر', 'لك'].forEach(t => U.chip(bar, t).style.border = 'none'); NM.run('tabs', bar, { mode: v, from: 0, to: 2 }, tl, 0.5); return 1.5; },
  });

  // UI07 stepper + bars that re-share the total
  NM.def('stepper', {
    family: 'UI choreography', entries: ['UI07'], variants: ['weighted', 'add', 'remove'],
    defaults: { mode: 'weighted', dur: 0.3, gap: 0.04 },
    make(wrap, o, tl, at) {
      const n0 = o.n0 || 5, n1 = o.mode === 'add' ? n0 + 2 : (o.mode === 'remove' ? n0 - 2 : n0), N = Math.max(n0, n1), H = wrap.offsetHeight || 60;
      const bars = Array.from({ length: N }, (_, i) => NM.el('div', { style: { flex: '1', alignSelf: 'flex-end', background: T.illumination, borderRadius: '6px 6px 0 0', marginInline: '3px', height: '0px' } }, wrap));
      const h0 = i => i < n0 ? H * 0.55 : 0, h1 = i => i < n1 ? (o.mode === 'weighted' ? H * (0.95 - 0.12 * i) : H * 0.55) : 0;
      bars.forEach((b, i) => tl.add(at + i * o.gap, o.dur, p => { b.style.height = px(h0(i) + (h1(i) - h0(i)) * p); b.style.opacity = (i >= n1 ? 1 - p : 1); }, { ease: 'out' }));
      if (o.label) NM.run('count', o.label, { from: n0, to: n1, dur: 0.15 }, tl, at);
      return at + N * o.gap + o.dur;
    },
    demo(cell, v, tl) { const c = U.stage(cell), lab = NM.text(c, '5', { fontSize: '26px' }), w = NM.el('div', { style: { display: 'flex', width: '70%', height: '70px', marginTop: '8px' } }, c); NM.run('stepper', w, { mode: v, n0: 5, label: lab }, tl, 0.6); return 1.6; },
  });

  // UI08 prompt typing → send → camera push (Nusuk AI)
  NM.def('prompt', {
    family: 'UI choreography', entries: ['UI08'], variants: ['type', 'type-send', 'type-send-zoom'],
    defaults: { mode: 'type-send', text: 'أريد موعدًا لزيارة الروضة' },
    make(box, o, tl, at) {
      const field = NM.el('div', { dir: 'rtl', style: { flex: 1, fontSize: '15px', color: T.ink, minHeight: '22px' } }, box);
      field.textContent = o.text;
      let t = NM.run('type', field, { text: o.text, caret: 'line' }, tl, at);
      if (o.mode === 'type') return t;
      const send = NM.el('div', { style: { width: '34px', height: '34px', borderRadius: '50%', background: T.mist, flex: 'none' } }, box);
      tl.add(t - 0.4, 0.2, p => { send.style.background = NM.mix(T.mist, T.illumination, p); }, { ease: 'out' });
      if (o.mode === 'type-send-zoom' && o.camera) { const sr = () => send; tl.add(t - 0.2, 0.4, p => { o.camera.style.transformOrigin = '18% 50%'; o.camera.style.transform = 'scale(' + (1 + 1.2 * p) + ')'; }, { ease: 'inOut' }); }
      NM.run('press', send, {}, tl, t);
      return t + 0.3;
    },
    demo(cell, v, tl) { const cam = NM.box(cell), c = U.stage(cam), bx = U.card(c, { width: '84%', display: 'flex', alignItems: 'center', gap: '10px', borderRadius: '24px' }); NM.run('prompt', bx, { mode: v, camera: cam }, tl, 0.2); return 3.4; },
  });

  // UI09 sheet content morph
  NM.def('sheet', {
    family: 'UI choreography', entries: ['UI09'], variants: ['swap', 'grow', 'shrink'],
    defaults: { mode: 'swap', dur: 0.35 },
    make(sh, o, tl, at) {
      const [a, b] = Array.from(sh.children); const ha = a.offsetHeight, hb = b ? b.offsetHeight : ha;
      if (b) { b.style.position = 'absolute'; b.style.left = b.style.right = '14px'; b.style.top = '14px'; b.style.opacity = 0; }
      const H0 = sh.offsetHeight, H1 = o.mode === 'grow' ? H0 * 1.5 : (o.mode === 'shrink' ? H0 * 0.65 : H0);
      tl.add(at, o.dur, p => { a.style.opacity = 1 - p; a.style.transform = 'translateY(' + (-14 * p) + 'px)'; if (b) { b.style.opacity = p; b.style.transform = 'translateY(' + (14 * (1 - p)) + 'px)'; } sh.style.height = px(H0 + (H1 - H0) * p); }, { ease: 'inOut' });
      return at + o.dur;
    },
    demo(cell, v, tl) {
      const c = NM.el('div', { style: { position: 'absolute', left: '10%', right: '10%', bottom: 0 } }, cell); cell.style.background = T.screen;
      const sh = U.card(c, { borderRadius: '28px 28px 0 0', position: 'relative', height: '96px', overflow: 'hidden' });
      NM.text(sh, 'نوع العربة', { fontSize: '16px', textAlign: 'right' }); NM.text(sh, 'كهربائية · 2 أشخاص', { fontSize: '16px', textAlign: 'right', color: T.illumination });
      NM.run('sheet', sh, { mode: v }, tl, 0.6); return 1.6;
    },
  });

  // UI10 list stream-in · UI12 card stack scroll
  NM.def('stream', {
    family: 'UI choreography', entries: ['UI10', 'UI12'], variants: ['fade', 'blur', 'slide', 'stack'],
    defaults: { mode: 'fade', gap: 0.15, dur: 0.25 },
    make(items, o, tl, at) {
      return NM.seq(tl, items, at, o.mode === 'stack' ? 0.08 : o.gap, o.mode === 'stack' ? 0.4 : o.dur, (it, p) => {
        it.style.opacity = p;
        if (o.mode === 'blur') it.style.filter = 'blur(' + ((1 - p) * 6) + 'px)';
        if (o.mode === 'slide' || o.mode === 'blur') it.style.transform = 'translateY(' + ((1 - p) * 12) + 'px)';
        if (o.mode === 'stack') it.style.transform = 'translateY(' + ((1 - p) * 40) + 'px) scale(' + (0.94 + 0.06 * p) + ')';
      }, { ease: 'out' });
    },
    demo(cell, v, tl) { const c = U.stage(cell), col = NM.el('div', { style: { width: '78%', display: 'flex', flexDirection: 'column', gap: '6px' } }, c); const its = ['البوابة 1 مفتوحة', 'الازدحام خفيف', 'موعدك 2:00 ص'].map(t => U.card(col, { padding: '8px 12px', direction: 'rtl', fontSize: '14px', textAlign: 'right' })); its.forEach((e, i) => e.textContent = ['البوابة 1 مفتوحة', 'الازدحام خفيف', 'موعدك 2:00 ص'][i]); NM.run('stream', its, { mode: v }, tl, 0.3); return 1.6; },
  });

  // UI11 timeline with a NOW line, then pull back
  NM.def('nowline', {
    family: 'UI choreography', entries: ['UI11'], variants: ['scroll', 'pullback'],
    defaults: { mode: 'scroll', dur: 0.6 },
    make(list, o, tl, at) {
      const host = list.parentNode, line = NM.el('div', { style: { position: 'absolute', left: '6%', right: '6%', top: '50%', height: '2px', background: T.terracotta, zIndex: 5 } }, host);
      NM.el('div', { text: 'الآن', style: { position: 'absolute', insetInlineStart: 0, top: '-20px', fontSize: '12px', color: T.terracotta, fontFamily: T.font } }, line);
      const dy = o.by || 60;
      tl.add(at, o.dur, p => { list.style.transform = 'translateY(' + (-dy * p) + 'px)'; }, { ease: 'inOut' });
      if (o.mode === 'pullback') tl.add(at + o.dur + 0.2, 0.8, p => { host.style.transform = 'scale(' + (1 - 0.35 * p) + ')'; }, { ease: 'inOut' });
      return at + o.dur + (o.mode === 'pullback' ? 1 : 0);
    },
    demo(cell, v, tl) {
      cell.style.background = T.screen; const host = NM.box(cell, { overflow: 'hidden' }), list = NM.el('div', { style: { position: 'absolute', left: '12%', right: '12%', top: '20%', display: 'flex', flexDirection: 'column', gap: '8px' } }, host);
      [['الفجر', '4:52 ص'], ['الشروق', '6:11 ص'], ['الظهر', '12:03 م'], ['العصر', '3:12 م']].forEach(([a, b]) => { const r = U.card(list, { padding: '8px 12px', display: 'flex', justifyContent: 'space-between', direction: 'rtl', fontSize: '14px' }); NM.el('span', { text: a }, r); NM.el('span', { text: b, style: { color: T.ash } }, r); });
      NM.run('nowline', list, { mode: v, by: 50 }, tl, 0.4); return 2.4;
    },
  });

  // UI13 row lift: one row (yours) lifts as a card while the list blurs past — no ranks
  NM.def('lift', {
    family: 'UI choreography', entries: ['UI13'], variants: ['lift', 'lift-highlight'],
    defaults: { mode: 'lift', dur: 0.3 },
    make(row, o, tl, at) {
      const list = row.parentNode;
      tl.add(at - 0.6, 0.6, p => { list.style.transform = 'translateY(' + (-(1 - p) * 40) + 'px)'; Array.from(list.children).forEach(r => { if (r !== row) r.style.filter = 'blur(' + ((1 - p) * 4 + 1.5 * p) + 'px)'; }); }, { ease: 'out' });
      tl.add(at, o.dur, p => { row.style.transform = 'scale(' + (1 + 0.06 * p) + ')'; row.style.boxShadow = '0 ' + (12 * p) + 'px ' + (28 * p) + 'px rgba(7,8,8,' + (0.16 * p) + ')'; row.style.background = '#fff'; row.style.zIndex = 3; if (o.mode === 'lift-highlight') row.style.outline = (2 * p) + 'px solid ' + T.illumination; }, { ease: 'out' });
      return at + o.dur;
    },
    demo(cell, v, tl) { cell.style.background = T.ivory; const c = NM.center(cell), list = NM.el('div', { style: { width: '74%' } }, c); const rows = ['حجز 1042', 'حجز 1043', 'حجزك · 1044', 'حجز 1045'].map(t => U.row(list, t, { background: T.white, marginBottom: '4px', textAlign: 'right' })); NM.run('lift', rows[2], { mode: v }, tl, 0.8); return 1.6; },
  });

  // UI14 checklist ticks one by one
  NM.def('checklist', {
    family: 'UI choreography', entries: ['UI14'], variants: ['on', 'on-off'],
    defaults: { mode: 'on', gap: 0.12, dur: 0.15 },
    make(boxes, o, tl, at) {
      let t = NM.seq(tl, boxes, at, o.gap, o.dur, (b, p) => { b.style.background = NM.mix(T.white, T.green, p); b.style.borderColor = NM.mix(T.mist, T.green, p); b.firstChild && (b.firstChild.style.opacity = p); }, { ease: 'out' });
      if (o.mode === 'on-off') t = NM.seq(tl, [boxes[1]], t + 0.3, 0, o.dur, (b, p) => { b.style.background = NM.mix(T.green, T.white, p); b.style.borderColor = NM.mix(T.green, T.mist, p); b.firstChild && (b.firstChild.style.opacity = 1 - p); }, { ease: 'out', fill: 'forwards' });
      return t;
    },
    demo(cell, v, tl) { const c = U.stage(cell), col = NM.el('div', { dir: 'rtl', style: { width: '74%' } }, c); const boxes = ['الهوية الوطنية', 'تصريح الزيارة', 'موعد الحضور'].map(t => { const r = U.row(col, t, { display: 'flex', alignItems: 'center', gap: '10px' }); const b = NM.el('div', { style: { width: '22px', height: '22px', borderRadius: '6px', border: '2px solid ' + T.mist, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '14px' } }); NM.el('span', { text: '✓', style: { opacity: 0 } }, b); r.prepend(b); return b; }); NM.run('checklist', boxes, { mode: v }, tl, 0.4); return 1.8; },
  });

  // UI15 skeleton → content
  NM.def('skeleton', {
    family: 'UI choreography', entries: ['UI15'], variants: ['fade', 'wipe'],
    defaults: { mode: 'fade', dur: 0.3 },
    make(pairs, o, tl, at) {
      pairs.forEach(([sk, real], i) => tl.add(at + i * 0.08, o.dur, p => { if (o.mode === 'wipe') { real.style.clipPath = 'inset(0 ' + ((1 - p) * 100) + '% 0 0)'; real.style.opacity = 1; sk.style.opacity = 1 - p; } else { real.style.opacity = p; sk.style.opacity = 1 - p; } }, { ease: 'out' }));
      return at + pairs.length * 0.08 + o.dur;
    },
    demo(cell, v, tl) {
      const c = U.stage(cell), col = NM.el('div', { style: { width: '74%', display: 'flex', flexDirection: 'column', gap: '8px' } }, c);
      const pairs = ['عربات العمرة', 'الروضة الشريفة', 'الفنادق'].map(t => { const w = NM.el('div', { style: { position: 'relative', height: '36px' } }, col); const sk = NM.el('div', { style: { position: 'absolute', inset: 0, borderRadius: '12px', background: T.pearl } }, w); const r = U.card(w, { position: 'absolute', inset: 0, padding: '0 12px', lineHeight: '36px', textAlign: 'right', fontSize: '14px', opacity: 0 }); r.textContent = t; r.dir = 'rtl'; return [sk, r]; });
      NM.run('skeleton', pairs, { mode: v }, tl, 0.6); return 1.6;
    },
  });

  // UI16 focus callout · CA08 focus pull
  NM.def('focus', {
    family: 'UI choreography', entries: ['UI16', 'CA08'], variants: ['label', 'control', 'to-back'],
    defaults: { mode: 'label', dur: 0.45, blur: 10 },
    make(bg, o, tl, at) {
      tl.add(at, o.dur, p => { const q = o.mode === 'to-back' ? 1 - p : p; bg.style.filter = 'blur(' + (o.blur * q) + 'px)'; bg.style.opacity = 1 - 0.35 * q; if (o.subject) { o.subject.style.opacity = o.mode === 'to-back' ? 1 - p : p; o.subject.style.transform = 'scale(' + (0.92 + 0.08 * (o.mode === 'to-back' ? 1 - p : p)) + ')'; } }, { ease: 'out' });
      return at + o.dur;
    },
    demo(cell, v, tl) {
      cell.style.background = T.screen; const bg = NM.box(cell); const g = NM.el('div', { style: { position: 'absolute', inset: '14%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' } }, bg); for (let i = 0; i < 4; i++) U.card(g, { height: '100%' });
      const sub = NM.center(cell); const lab = v === 'control' ? U.btn(sub, 'ابدأ الطواف', { background: T.illumination }) : U.card(sub, { padding: '8px 16px', fontSize: '15px' }); if (v !== 'control') lab.textContent = 'افتح دليل العمرة';
      NM.run('focus', bg, { mode: v, subject: sub }, tl, 0.5); return 1.6;
    },
  });

  // UI17 thinking dots (loop only while waiting) → streamed answer → stacked answer cards
  NM.def('thinking', {
    family: 'UI choreography', entries: ['UI17'], variants: ['dots', 'stream', 'cards'],
    defaults: { mode: 'dots', wait: 1.2 },
    make(box, o, tl, at) {
      const dots = NM.el('div', { style: { display: 'flex', gap: '6px', justifyContent: 'center' } }, box), d = [0, 1, 2].map(() => NM.el('div', { style: { width: '9px', height: '9px', borderRadius: '50%', background: T.ash } }, dots));
      tl.add(at, o.wait, (p, r, l) => d.forEach((x, i) => { const ph = (l * 1000 / 1200 + i * 0.18) % 1; x.style.opacity = 0.3 + 0.7 * Math.max(0, Math.sin(ph * Math.PI)); }), { ease: 'linear' });
      tl.add(at + o.wait, 0.2, p => { dots.style.opacity = 1 - p; }, { ease: 'in', fill: 'forwards' });
      if (o.mode === 'dots') return at + o.wait + 0.2;
      if (o.mode === 'stream') { const ans = NM.text(box, o.text || 'إليك المواعيد المتاحة هذا الأسبوع، اختر ما يناسبك.', { fontSize: '15px', textAlign: 'right', marginTop: '-10px' }); return NM.run('type', ans, { mode: 'stream', caret: 'none' }, tl, at + o.wait + 0.2); }
      const cards = ['الأوقات', 'المسار', 'التذكير'].map(t => { const c = U.card(box, { padding: '8px 12px', fontSize: '14px', marginTop: '6px', textAlign: 'right' }); c.textContent = t; return c; });
      return NM.run('stream', cards, { mode: 'stack' }, tl, at + o.wait + 0.2);
    },
    demo(cell, v, tl) { const c = U.stage(cell), box = NM.el('div', { dir: 'rtl', style: { width: '80%' } }, c); NM.run('thinking', box, { mode: v }, tl, 0.2); return 3.6; },
  });

  // UI18 source tree: the line branches from the question to the sources Nusuk AI really used
  NM.def('tree', {
    family: 'UI choreography', entries: ['UI18'], variants: ['tree', 'fan'],
    defaults: { mode: 'tree', each: 0.3, gap: 0.12 },
    make(host, o, tl, at) {
      const W = host.clientWidth, H = host.clientHeight, svg = NM.svg('svg', { width: W, height: H, style: 'position:absolute;inset:0' }, host);
      const src = o.sources || ['وزارة الحج والعمرة', 'الهيئة العامة للعناية بالحرمين', 'نسك'], x0 = W * 0.82, y0 = H * 0.5;
      return NM.seq(tl, src, at, o.gap, o.each, (s, p, i) => {
        if (!s.el) { const y = H * (0.22 + 0.56 * i / (src.length - 1)), x = W * 0.3; s = src[i] = { x, y, l: NM.svg('path', { fill: 'none', stroke: T.illumination, 'stroke-width': 2 }, svg), d: NM.svg('circle', { r: 5, fill: T.illumination }, svg), t: NM.el('div', { text: s, dir: 'rtl', style: { position: 'absolute', left: '2%', width: '24%', top: (y - 10) + 'px', fontSize: '12px', textAlign: 'left', fontFamily: T.font, color: T.ink, opacity: 0 } }, host), el: 1 }; }
        const mx = o.mode === 'fan' ? s.x : (x0 + s.x) / 2, ex = x0 + (s.x - x0) * p, ey = y0 + (s.y - y0) * p;
        s.l.setAttribute('d', o.mode === 'fan' ? 'M' + x0 + ',' + y0 + ' L' + ex + ',' + ey : 'M' + x0 + ',' + y0 + ' C' + mx + ',' + y0 + ' ' + mx + ',' + (y0 + (s.y - y0) * Math.min(1, p * 2)) + ' ' + ex + ',' + ey);
        s.d.setAttribute('cx', ex); s.d.setAttribute('cy', ey); s.t.style.opacity = NM.range(p, 0.7, 1);
      }, { ease: 'out' });
    },
    demo(cell, v, tl) { cell.style.background = T.white; const h = NM.box(cell); NM.el('div', { style: { position: 'absolute', right: '10%', top: 'calc(50% - 8px)', width: '16px', height: '16px', borderRadius: '50%', background: T.terracotta } }, h); NM.run('tree', h, { mode: v }, tl, 0.3); return 1.6; },
  });

  // UI19 raised tile press
  NM.def('tile', {
    family: 'UI choreography', entries: ['UI19'], variants: ['press', 'press-drop'],
    defaults: { mode: 'press', dur: 0.2 },
    make(t, o, tl, at) {
      tl.add(at, o.dur, p => { const k = Math.sin(Math.PI * p); t.style.transform = 'translateY(' + (k * 5) + 'px)'; t.style.boxShadow = '0 ' + (8 - 6 * k) + 'px 0 ' + T.mist + ', 0 ' + (14 - 8 * k) + 'px 24px rgba(7,8,8,0.12)'; }, { ease: 'linear' });
      if (o.mode === 'press-drop') { const host = t.parentNode, rnd = NM.rng(4); for (let i = 0; i < 3; i++) { const b = NM.el('div', { style: { position: 'absolute', width: '12px', height: '12px', borderRadius: '50%', background: [T.gold, T.teal, T.rose][i], left: (45 + i * 5) + '%', top: '40%', opacity: 0 } }, host); tl.add(at + 0.1 + i * 0.05, 0.6, p => { b.style.opacity = 1 - NM.range(p, 0.7, 1); b.style.transform = 'translate(' + ((rnd() - 0.5) * 4 + (i - 1) * 40 * p) + 'px,' + (90 * p * p) + 'px)'; }, { ease: 'in' }); } }
      return at + o.dur;
    },
    demo(cell, v, tl) { cell.style.background = T.screen; const c = NM.center(cell), t = U.card(c, { width: '110px', height: '110px', borderRadius: '26px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 0 ' + T.mist, fontSize: '13px', textAlign: 'center' }); t.textContent = 'إيقاف التنبيهات'; NM.run('tile', t, { mode: v }, tl, 0.6); return 1.6; },
  });
})(window.NM);
