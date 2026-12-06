/* nusuk-motion · camera and device (CA01–CA07, CA09, CA10, NU22). CA08 focus pull lives in ui.js (`focus`).
   Films use the DL Device and NusukCard; the demos draw token-styled stand-ins. Whip pans are for interface scenes only. */
(function (NM) {
  'use strict';
  const T = NM.tok, U = NM.ui, px = v => Math.round(v) + 'px';

  // ── stand-ins ────────────────────────────────────────────────────────────────────────────────────────
  // a generic Nusuk-like screen: title, hero, rows (no real data, no logo)
  U.screen = function (parent, o) {
    o = o || {};
    const s = NM.el('div', { dir: 'rtl', style: { position: 'absolute', inset: 0, background: o.bg || T.screen, fontFamily: T.font, padding: '16% 7% 6%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: '3.5%' } }, parent);
    const fs = (o.w || 120) * 0.07;
    NM.el('div', { text: o.title || 'عربات العمرة', style: { fontSize: px(fs * 1.5), fontWeight: 400, color: T.ink } }, s);
    NM.el('div', { style: { height: '22%', borderRadius: px(fs * 1.2), background: o.accent || T.teal, flexShrink: 0 } }, s);
    (o.rows || ['اختر التاريخ', 'اختر الوقت', 'عدد الأشخاص']).forEach((r, i) => {
      const row = NM.el('div', { style: { display: 'flex', alignItems: 'center', gap: '6%', background: '#fff', borderRadius: px(fs), padding: '5% 6%', flexShrink: 0 } }, s);
      NM.el('div', { style: { width: px(fs * 1.6), height: px(fs * 1.6), borderRadius: '50%', background: [T.gold, T.rose, T.green][i % 3], flexShrink: 0 } }, row);
      NM.el('div', { text: r, style: { fontSize: px(fs), color: T.slate, whiteSpace: 'nowrap' } }, row);
    });
    NM.el('div', { text: o.cta || 'متابعة', style: { marginTop: 'auto', height: px(fs * 3.2), lineHeight: px(fs * 3.2), borderRadius: '999px', background: T.ink, color: '#fff', textAlign: 'center', fontSize: px(fs * 1.1), fontWeight: 400, flexShrink: 0 } }, s);
    return s;
  };
  // a phone the DL Device proportions (402 × 874), centred in its parent
  U.phone = function (parent, o) {
    o = o || {};
    const W = o.w || parent.clientHeight * 0.4, H = W * 874 / 402;
    const ph = NM.el('div', { style: { position: 'absolute', left: '50%', top: '50%', width: px(W), height: px(H), marginLeft: px(-W / 2), marginTop: px(-H / 2 + (o.dy || 0)), borderRadius: px(W * 0.16), background: T.ink, padding: px(W * 0.03), boxSizing: 'border-box', isolation: 'isolate', boxShadow: '0 ' + px(W * 0.12) + ' ' + px(W * 0.3) + ' rgba(7,8,8,0.22)' } }, parent);
    const scr = NM.el('div', { style: { position: 'relative', width: '100%', height: '100%', borderRadius: px(W * 0.13), overflow: 'hidden', background: T.screen } }, ph);
    NM.el('div', { style: { position: 'absolute', top: px(W * 0.035), left: '50%', width: px(W * 0.3), height: px(W * 0.085), marginLeft: px(-W * 0.15), borderRadius: '99px', background: T.ink, zIndex: 5 } }, scr);
    U.screen(scr, Object.assign({ w: W }, o));
    ph.screen = scr; ph.W = W; ph.H = H;
    return ph;
  };

  // CA01 device swoop-in · CA02 device rise (then a slow drift while on screen)
  NM.def('device', {
    family: 'Camera and device', entries: ['CA01', 'CA02'], variants: ['swoop', 'tilt', 'blur', 'rise', 'rise-tilt'],
    defaults: { mode: 'swoop', dur: 0.65, drift: 6, until: 0 },
    make(ph, o, tl, at) {
      const W = ph.offsetWidth, H = ph.offsetHeight, rise = o.mode.indexOf('rise') === 0, tilt = o.mode === 'tilt' || o.mode === 'rise-tilt', blur = o.mode === 'blur';
      ph.parentNode.style.perspective = px(W * 6);
      let drift = 0;
      const set = (p) => {
        const q = 1 - p, tx = rise ? 0 : q * W * 1.6, ty = rise ? q * H * 0.95 : q * H * 0.7;
        const rz = rise ? 0 : q * -16, rx = tilt ? (rise ? 26 * q + 8 : 18 * q + 6) : 0, ry = tilt && !rise ? -30 * q - 12 : 0;
        ph.style.transform = 'translate(' + tx.toFixed(1) + 'px,' + (ty - drift).toFixed(1) + 'px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) rotate(' + rz.toFixed(2) + 'deg)';
        ph.style.filter = blur ? 'blur(' + (Math.sin(Math.PI * Math.min(1, q * 1.1)) * 10).toFixed(1) + 'px)' : '';
        ph.style.opacity = NM.range(p, 0, 0.15);
      };
      tl.add(at, o.dur, p => { drift = 0; set(p); }, { ease: 'out' });
      if (o.until > at + o.dur && o.drift) tl.add(at + o.dur, o.until - at - o.dur, (p, raw, local) => { drift = o.drift * Math.max(0, local); set(1); }, { ease: 'linear', fill: 'forwards' });
      return at + o.dur;
    },
    demo(cell, v, tl) {
      cell.style.background = T.ivory; cell.style.overflow = 'hidden';
      const ph = U.phone(cell, { w: cell.clientHeight * 0.36, dy: v.indexOf('rise') === 0 ? cell.clientHeight * 0.18 : 0 });
      NM.run('device', ph, { mode: v, until: 2.6 }, tl, 0.3); return 2.6;
    },
  });

  // CA03 push in / pull out on a point of the interface
  NM.def('push', {
    family: 'Camera and device', entries: ['CA03'], variants: ['push', 'pull', 'push-pull'],
    defaults: { mode: 'push', scale: 1.8, dur: 1.2, hold: 0.6 },
    make(cam, o, tl, at) {
      const W = o.w || cam.clientWidth, H = o.h || cam.clientHeight, full = { x: 0, y: 0, w: W, h: H }, near = NM.rect(W, H, o.fx * W, o.fy * H, o.scale);
      const a = o.mode === 'pull' ? near : full, b = o.mode === 'pull' ? full : near;
      tl.add(at, o.dur, p => NM.view(cam, W, H, NM.lerpRect(a, b, p)), { ease: 'inOut' });
      if (o.mode !== 'push-pull') return at + o.dur;
      tl.add(at + o.dur + o.hold, o.dur, p => NM.view(cam, W, H, NM.lerpRect(near, full, p)), { ease: 'inOut', fill: 'forwards' });
      return at + 2 * o.dur + o.hold;
    },
    demo(cell, v, tl) {
      cell.style.background = T.white;
      const cam = NM.box(cell), c = NM.center(cam);
      const card = U.card(c, { width: '70%', display: 'flex', flexDirection: 'column', gap: '8px' });
      NM.el('div', { text: 'اختر الوقت', dir: 'rtl', style: { fontSize: '14px', fontWeight: 400 } }, card);
      const row = NM.el('div', { dir: 'rtl', style: { display: 'flex', gap: '6px' } }, card);
      ['9:00', '9:30', '10:00', '10:30'].forEach((t, i) => NM.el('div', { text: t, style: { flex: 1, textAlign: 'center', padding: '6px 0', borderRadius: '10px', border: '1px solid ' + (i === 1 ? T.ink : T.mist), background: i === 1 ? T.ink : '#fff', color: i === 1 ? '#fff' : T.ink, fontSize: '12px' } }, row));
      NM.run('push', cam, { mode: v, fx: 0.62, fy: 0.58, scale: 2.2 }, tl, 0.3); return v === 'push-pull' ? 3.6 : 2;
    },
  });

  // CA04 pan across a wide interface
  NM.def('pan', {
    family: 'Camera and device', entries: ['CA04'], variants: ['horizontal', 'vertical'],
    defaults: { mode: 'horizontal', dur: 1.6 },
    make(strip, o, tl, at) {
      const hz = o.mode === 'horizontal', host = strip.parentNode, dx = strip.scrollWidth - host.clientWidth, dy = strip.scrollHeight - host.clientHeight;
      tl.add(at, o.dur, p => { strip.style.transform = hz ? 'translateX(' + ((o.rtl ? 1 : -1) * dx * p).toFixed(1) + 'px)' : 'translateY(' + (-dy * p).toFixed(1) + 'px)'; }, { ease: 'inOut' });
      return at + o.dur;
    },
    demo(cell, v, tl) {
      cell.style.background = T.screen;
      const hz = v === 'horizontal', h = cell.clientHeight, w = cell.clientWidth;
      const strip = NM.el('div', { dir: 'rtl', style: { position: 'absolute', top: hz ? '18%' : '0', right: hz ? '0' : '12%', left: hz ? 'auto' : '12%', display: 'flex', flexDirection: hz ? 'row' : 'column', gap: '10px', padding: '10px' } }, cell);
      const names = ['الروضة الشريفة', 'عربات العمرة', 'مواقيت الصلاة', 'القبلة', 'نسك الإنسانية', 'بطاقة نسك', 'المساعد الذكي'];
      names.forEach((n, i) => {
        const c = U.card(strip, { position: 'relative', width: hz ? px(w * 0.36) : 'auto', height: hz ? px(h * 0.62) : px(h * 0.3), flexShrink: 0, display: 'flex', flexDirection: hz ? 'column' : 'row', justifyContent: hz ? 'space-between' : 'flex-start', alignItems: hz ? 'flex-start' : 'center', gap: '10px', fontSize: px(h * 0.075), fontWeight: 400 });
        NM.el('div', { style: { width: px(h * 0.12), height: px(h * 0.12), borderRadius: '50%', flexShrink: 0, background: [T.teal, T.gold, T.green, T.deepBlue, T.rose, T.ink, T.lilac][i] } }, c);
        NM.el('div', { text: n, style: { whiteSpace: 'nowrap' } }, c);
      });
      NM.run('pan', strip, { mode: v, rtl: true }, tl, 0.3); return 2.2;
    },
  });

  // CA05 whip pan between interface scenes (never on sacred imagery)
  NM.def('whip', {
    family: 'Camera and device', entries: ['CA05'], variants: ['left', 'right', 'up'],
    defaults: { mode: 'left', dur: 0.22 },
    make(pair, o, tl, at) {
      const a = pair[0], b = pair[1], host = a.parentNode, W = host.clientWidth, H = host.clientHeight;
      const ax = o.mode === 'up' ? 0 : (o.mode === 'left' ? -1 : 1), ay = o.mode === 'up' ? -1 : 0;
      tl.add(at, o.dur, p => {
        const k = Math.sin(Math.PI * p), bl = (k * 18).toFixed(1);
        a.style.transform = 'translate(' + (ax * W * 1.1 * p).toFixed(1) + 'px,' + (ay * H * 1.1 * p).toFixed(1) + 'px)';
        b.style.transform = 'translate(' + (-ax * W * 1.1 * (1 - p)).toFixed(1) + 'px,' + (-ay * H * 1.1 * (1 - p)).toFixed(1) + 'px)';
        a.style.filter = b.style.filter = (ay ? 'blur(' + (bl * 0.3) + 'px) ' : '') + 'blur(' + bl + 'px)';
        b.style.visibility = p > 0 ? 'visible' : 'hidden';
      }, { ease: 'inOut' });
      return at + o.dur;
    },
    demo(cell, v, tl) {
      const a = NM.box(cell, { background: T.screen }), b = NM.box(cell, { background: T.ink, visibility: 'hidden' });
      NM.text(NM.center(a), 'مواقيت الصلاة', { fontSize: px(cell.clientHeight * 0.13), fontWeight: 400 });
      NM.text(NM.center(b), 'القبلة', { fontSize: px(cell.clientHeight * 0.13), color: '#fff', fontWeight: 400 });
      NM.run('whip', [a, b], { mode: v }, tl, 0.6); return 1.4;
    },
  });

  // CA06 3D tilt fly-through along a line or over a card, with a light shaft
  NM.def('flythrough', {
    family: 'Camera and device', entries: ['CA06'], variants: ['line', 'card'],
    defaults: { mode: 'line', dur: 2.6 },
    make(plane, o, tl, at) {
      const host = plane.parentNode, W = host.clientWidth, line = o.mode === 'line';
      host.style.perspective = px(W * 0.9); host.style.perspectiveOrigin = '50% 30%';
      tl.add(at, o.dur, p => {
        plane.style.transform = line
          ? 'translateY(' + px(host.clientHeight * 0.12) + ') rotateX(62deg) translateX(' + ((o.rtl === false ? 0.5 - p : p - 0.5) * W * 1.6).toFixed(1) + 'px)'
          : 'rotateX(' + (48 - 18 * p).toFixed(2) + 'deg) rotateZ(' + (-24 + 18 * p).toFixed(2) + 'deg) translateY(' + ((0.3 - 0.5 * p) * host.clientHeight).toFixed(1) + 'px) scale(' + (0.9 + 0.25 * p).toFixed(3) + ')';
      }, { ease: 'inOut' });
      if (o.shaft) tl.add(at, 0.3, p => { o.shaft.style.opacity = p; }, { ease: 'out' });
      return at + o.dur;
    },
    demo(cell, v, tl) {
      const W = cell.clientWidth, H = cell.clientHeight, line = v === 'line';
      cell.style.background = T.ink; cell.style.overflow = 'hidden';
      const host = NM.box(cell), plane = NM.el('div', { style: { position: 'absolute', left: line ? '-40%' : '20%', top: line ? '30%' : '18%', width: line ? '180%' : '60%', height: line ? '40%' : '64%', transformStyle: 'preserve-3d' } }, host);
      if (line) {
        NM.el('div', { style: { position: 'absolute', left: 0, right: 0, top: '50%', height: '3px', background: NM.rgba(T.gold, 0.9) } }, plane);
        ['الميقات', 'الإحرام', 'الطواف', 'السعي', 'التحلل'].forEach((s, i) => { const x = 92 - i * 21;   /* the journey reads from the right */ NM.el('div', { style: { position: 'absolute', left: x + '%', top: '50%', width: '16px', height: '16px', margin: '-7px 0 0 -8px', borderRadius: '50%', background: T.gold, boxShadow: '0 0 18px ' + T.gold } }, plane); NM.el('div', { text: s, dir: 'rtl', style: { position: 'absolute', left: (x - 6) + '%', width: '12%', top: '62%', textAlign: 'center', color: '#fff', fontFamily: T.font, fontSize: px(H * 0.1) } }, plane); });
      } else {
        const c = NM.el('div', { style: { position: 'absolute', inset: 0, borderRadius: '18px', background: 'linear-gradient(135deg,' + T.charcoal + ',' + T.graphite + ')', border: '1px solid ' + NM.rgba(T.gold, 0.5), boxShadow: '0 30px 60px rgba(0,0,0,0.5)' } }, plane);
        NM.el('div', { text: 'بطاقة نسك', dir: 'rtl', style: { position: 'absolute', right: '10%', top: '12%', color: T.gold, fontFamily: T.font, fontSize: px(H * 0.09) } }, c);
        NM.el('div', { style: { position: 'absolute', left: '10%', bottom: '14%', width: '22%', height: '18%', borderRadius: '6px', background: NM.rgba(T.gold, 0.7) } }, c);
      }
      const shaft = NM.el('div', { style: { position: 'absolute', left: '38%', width: '24%', top: 0, bottom: 0, background: 'linear-gradient(180deg,' + NM.rgba('#ffffff', 0.18) + ',' + NM.rgba('#ffffff', 0) + ')', filter: 'blur(8px)', opacity: 0, pointerEvents: 'none' } }, cell);
      NM.run('flythrough', plane, { mode: v, shaft }, tl, 0.2); return 3;
    },
  });

  // CA07 layered parallax (none under Reduce Motion, M10)
  NM.def('parallax', {
    family: 'Camera and device', entries: ['CA07'], variants: ['two-layers', 'fanned', 'soft-shapes'],
    defaults: { dur: 4, speeds: [4, 8, 14] },
    make(layers, o, tl, at) {
      if (o.reduce || NM.reduce) return at;
      layers.forEach((L, i) => { const sp = o.speeds[i % o.speeds.length], base = L.style.transform || ''; tl.add(at, o.dur, (p, raw, local) => { const d = sp * Math.max(0, local); L.style.transform = base + ' translate(' + (o.dx === undefined ? -d : o.dx * d).toFixed(2) + 'px,' + (-(o.dy || 0.35) * d).toFixed(2) + 'px)'; }, { ease: 'linear' }); });
      return at + o.dur;
    },
    demo(cell, v, tl) {
      cell.style.background = T.ivory; cell.style.overflow = 'hidden';
      const H = cell.clientHeight, W = cell.clientWidth, layers = [];
      if (v === 'two-layers') {
        const back = NM.el('div', { style: { position: 'absolute', left: '6%', top: '10%', width: '78%', height: '86%', borderRadius: '14px', background: T.pearl } }, cell);
        const front = U.card(cell, { position: 'absolute', left: '34%', top: '26%', width: '52%', height: '58%' }); U.screen(front, { w: W * 0.5, title: 'تصريح الروضة', rows: ['الخميس 12 ديسمبر', '9:30 صباحًا'] });
        layers.push(back, front);
      } else if (v === 'fanned') {
        [-14, -5, 4].forEach((r, i) => { const c = U.card(cell, { position: 'absolute', left: (22 + i * 14) + '%', top: (18 + i * 4) + '%', width: '34%', height: '64%', transform: 'rotate(' + r + 'deg)', background: ['#fff', T.ivory, '#fff'][i] }); NM.el('div', { style: { height: '38%', borderRadius: '10px', background: [T.teal, T.gold, T.rose][i] } }, c); layers.push(c); });
      } else {
        [[T.gold, 0.5, 0.1, 0.2], [T.teal, 0.36, 0.6, 0.5], [T.lilac, 0.28, 0.3, 0.62]].forEach(s => layers.push(NM.el('div', { style: { position: 'absolute', left: (s[2] * 100) + '%', top: (s[3] * 100 - 20) + '%', width: px(H * s[1] * 1.6), height: px(H * s[1] * 1.6), borderRadius: '50%', background: NM.rgba(s[0], 0.35), filter: 'blur(14px)' } }, cell)));
        NM.text(NM.center(cell), 'سكينة', { fontSize: px(H * 0.16), fontWeight: 300 });
      }
      NM.run('parallax', layers, { dur: 4 }, tl, 0); return 4;
    },
  });

  // CA09 zoom into one item from a cloud; it becomes the detail view
  NM.def('zoomTo', {
    family: 'Camera and device', entries: ['CA09'], variants: ['to-row', 'to-card'],
    defaults: { dur: 0.8, fill: 0.92 },
    make(cam, o, tl, at) {
      const W = cam.clientWidth, H = cam.clientHeight, it = o.item, r = { x: it.offsetLeft, y: it.offsetTop, w: it.offsetWidth, h: it.offsetHeight };
      const S = Math.min(W / r.w, H / r.h) * o.fill, near = NM.rect(W, H, r.x + r.w / 2, r.y + r.h / 2, S), full = { x: 0, y: 0, w: W, h: H };
      const others = Array.from(cam.querySelectorAll('[data-cloud]')).filter(e => e !== it);
      tl.add(at, o.dur, p => { NM.view(cam, W, H, NM.lerpRect(full, near, p)); others.forEach(e => { e.style.opacity = 1 - 0.85 * p; }); }, { ease: 'inOut' });
      if (o.detail) tl.add(at + o.dur * 0.7, 0.3, p => { o.detail.style.opacity = p; }, { ease: 'out' });
      return at + o.dur + 0.1;
    },
    demo(cell, v, tl) {
      cell.style.background = T.screen;
      const cam = NM.box(cell), W = cell.clientWidth, H = cell.clientHeight, row = v === 'to-row', n = row ? 7 : 12, cols = row ? 1 : 4;
      let item = null;
      for (let i = 0; i < n; i++) {
        const e = row
          ? NM.el('div', { 'data-cloud': 1, style: { position: 'absolute', left: '20%', width: '60%', top: px(8 + i * (H - 16) / n), height: px((H - 16) / n - 5), borderRadius: '8px', background: '#fff' } }, cam)
          : NM.el('div', { 'data-cloud': 1, style: { position: 'absolute', left: px(10 + (i % cols) * (W - 20) / cols), top: px(10 + Math.floor(i / cols) * (H - 20) / 3), width: px((W - 20) / cols - 8), height: px((H - 20) / 3 - 8), borderRadius: '10px', background: '#fff' } }, cam);
        NM.el('div', { style: { position: 'absolute', insetInlineEnd: '8%', top: '25%', width: '28%', height: '50%', maxWidth: '26px', borderRadius: '50%', background: [T.teal, T.gold, T.rose, T.green][i % 4] } }, e);
        if (i === (row ? 3 : 6)) item = e;
      }
      const detail = NM.el('div', { dir: 'rtl', style: { position: 'absolute', inset: 0, background: '#fff', opacity: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 10%', fontFamily: T.font, color: T.ink } }, cell);
      NM.el('div', { text: row ? 'باب الملك فهد' : 'مجموعتك', style: { fontSize: px(H * 0.12), fontWeight: 400 } }, detail);
      NM.el('div', { text: row ? 'مفتوح · 120 م' : '12 حاجًا · معًا الآن', style: { fontSize: px(H * 0.075), color: T.ash } }, detail);
      NM.run('zoomTo', cam, { item, detail }, tl, 0.4); return 1.8;
    },
  });

  // CA10 · NU22 turntable: the Nusuk card turns in light with a sheen sweep
  NM.def('turntable', {
    family: 'Camera and device', entries: ['CA10', 'NU22'], variants: ['rotate', 'rock'],
    defaults: { mode: 'rock', dur: 6, rock: 28 },
    make(card, o, tl, at) {
      const host = card.parentNode; host.style.perspective = px(card.offsetWidth * 4);
      card.style.transformStyle = 'preserve-3d';
      const sheen = o.sheen;
      tl.add(at, o.dur, p => {
        const a = o.mode === 'rotate' ? 360 * p : o.rock * Math.sin(2 * Math.PI * p);
        card.style.transform = 'rotateX(8deg) rotateY(' + a.toFixed(2) + 'deg)';
        if (sheen) { const f = ((a % 360) + 360) % 360, facing = Math.cos(f * Math.PI / 180); sheen.style.opacity = Math.max(0, facing) * 0.9; sheen.style.transform = 'translateX(' + (-120 + 240 * ((Math.sin(a * Math.PI / 180) + 1) / 2)).toFixed(1) + '%)'; }
      }, { ease: o.mode === 'rotate' ? 'linear' : 'sine' });
      return at + o.dur;
    },
    demo(cell, v, tl) {
      cell.style.background = 'radial-gradient(60% 70% at 50% 40%,' + T.charcoal + ',' + T.ink + ')';
      const H = cell.clientHeight, w = H * 0.9, h = w * 0.63, c = NM.center(cell);
      const card = NM.el('div', { style: { position: 'relative', width: px(w), height: px(h) } }, c);
      const face = (back) => NM.el('div', { style: { position: 'absolute', inset: 0, borderRadius: px(w * 0.06), background: back ? T.charcoal : 'linear-gradient(135deg,#1f2224,' + T.graphite + ')', border: '1px solid ' + NM.rgba(T.gold, 0.45), backfaceVisibility: 'hidden', transform: back ? 'rotateY(180deg)' : 'none', overflow: 'hidden' } }, card);
      const f = face(false), b = face(true);
      NM.el('div', { text: 'بطاقة نسك', dir: 'rtl', style: { position: 'absolute', right: '8%', top: '10%', color: T.gold, fontFamily: T.font, fontSize: px(h * 0.13) } }, f);
      NM.el('div', { style: { position: 'absolute', left: '8%', top: '36%', width: '18%', height: '26%', borderRadius: '5px', background: 'linear-gradient(135deg,' + T.longing + ',' + T.illumination + ')' } }, f);
      NM.el('div', { text: '•••• 2741', style: { position: 'absolute', left: '8%', bottom: '10%', color: NM.rgba('#ffffff', 0.7), fontFamily: T.font, fontSize: px(h * 0.1), letterSpacing: '1px' } }, f);
      NM.el('div', { style: { position: 'absolute', left: 0, right: 0, top: '18%', height: '16%', background: T.ink } }, b);
      const sheen = NM.el('div', { style: { position: 'absolute', top: '-20%', bottom: '-20%', width: '40%', left: '30%', background: 'linear-gradient(100deg,transparent,' + NM.rgba('#ffffff', 0.22) + ',transparent)', pointerEvents: 'none' } }, f);
      NM.run('turntable', card, { mode: v, sheen, dur: v === 'rotate' ? 6 : 4 }, tl, 0); return v === 'rotate' ? 6 : 4;
    },
  });
})(window.NM);
