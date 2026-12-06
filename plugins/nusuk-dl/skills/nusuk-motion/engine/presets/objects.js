/* nusuk-motion · objects (OB01, OB03–OB07). OB02 coin burst is an avoid (money spectacle, M4).
   The Nusuk logo never spins, flips, extrudes or sits in a disc (DESIGN.md › Logo): the medallion and the
   extruded slab carry a feature icon or the eight-point star, never the mark. */
(function (NM) {
  'use strict';
  const T = NM.tok, U = NM.ui, px = v => Math.round(v) + 'px';

  // stand-in booking ticket (Golf Carts): perforation, notches, a code block (decorative)
  U.ticket = function (parent, o) {
    o = o || {};
    const w = o.w || 220, h = w * 0.5;
    const t = NM.el('div', { dir: 'rtl', style: Object.assign({ position: 'absolute', width: px(w), height: px(h), borderRadius: px(w * 0.06), background: '#fff', boxShadow: '0 ' + px(w * 0.04) + ' ' + px(w * 0.1) + ' rgba(7,8,8,0.16)', fontFamily: T.font, color: T.ink, overflow: 'hidden' }, o.style || {}) }, parent);
    const fs = w * 0.056, txt = { position: 'absolute', right: '7%', left: '35%', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' };
    NM.el('div', { text: o.title || 'عربات العمرة', style: Object.assign({ top: '12%', fontSize: px(fs * 1.3), fontWeight: 400 }, txt) }, t);
    NM.el('div', { text: o.line || 'الخميس 12 ديسمبر', style: Object.assign({ top: '40%', fontSize: px(fs), color: T.ash }, txt) }, t);
    NM.el('div', { text: o.meta || '9:30 · شخصان', style: Object.assign({ top: '62%', fontSize: px(fs), color: T.ash }, txt) }, t);
    const perf = NM.el('div', { style: { position: 'absolute', left: '30%', top: '8%', bottom: '8%', width: 0, borderLeft: '2px dashed ' + T.mist, transformOrigin: '50% 0' } }, t);
    [0, 1].forEach(k => NM.el('div', { style: { position: 'absolute', left: px(w * 0.3 - w * 0.035), [k ? 'bottom' : 'top']: px(-w * 0.035), width: px(w * 0.07), height: px(w * 0.07), borderRadius: '50%', background: o.ground || T.screen } }, t));
    const code = NM.el('div', { style: { position: 'absolute', left: '6%', top: '50%', width: px(w * 0.18), height: px(w * 0.18), marginTop: px(-w * 0.09), borderRadius: px(w * 0.02), background: 'repeating-linear-gradient(90deg,' + T.ink + ' 0 3px,transparent 3px 5px),repeating-linear-gradient(0deg,' + T.ink + ' 0 3px,transparent 3px 6px)', opacity: 0.85 } }, t);
    t.perf = perf; t.code = code; t.W = w; t.H = h;
    return t;
  };
  // a disc carrying an icon or the eight-point star (never the logo)
  U.disc = function (parent, o) {
    o = o || {};
    const d = o.d || 120, wrap = NM.el('div', { style: { position: 'relative', width: px(d), height: px(d), transformStyle: 'preserve-3d' } }, parent);
    const face = back => { const f = NM.el('div', { style: { position: 'absolute', inset: 0, borderRadius: '50%', background: back ? T.illumination : 'radial-gradient(circle at 35% 30%,' + T.longing + ',' + T.illumination + ')', boxShadow: 'inset 0 0 0 ' + px(d * 0.04) + ' ' + NM.rgba('#ffffff', 0.35), backfaceVisibility: 'hidden', transform: back ? 'rotateY(180deg)' : 'translateZ(1px)' } }, wrap); const s = NM.svg('svg', { viewBox: '0 0 100 100', width: '100%', height: '100%', style: 'position:absolute;inset:0' }, f); NM.svg('path', { d: NM.star8(50, 50, 30), fill: 'none', stroke: '#fff', 'stroke-width': 4, 'stroke-linejoin': 'round' }, s); NM.svg('circle', { cx: 50, cy: 50, r: 9, fill: '#fff' }, s); return f; };
    face(false); face(true);
    return wrap;
  };

  // OB01 medallion flip-in (adapted)
  NM.def('medallion', {
    family: 'Objects', entries: ['OB01'], variants: ['flip-in', 'roll', 'edge-spin'],
    defaults: { mode: 'flip-in', dur: 0.7 },
    make(disc, o, tl, at) {
      const host = disc.parentNode, d = disc.offsetWidth; host.style.perspective = px(d * 6);
      if (o.mode === 'roll') {
        const dist = o.dist || d * 3, dir = o.rtl === false ? -1 : 1;     // rolls in from the reading side
        tl.add(at, o.dur * 1.4, p => { const x = dir * dist * (1 - p); disc.style.transform = 'translateX(' + x.toFixed(1) + 'px) rotate(' + (-(x / (d / 2)) * 180 / Math.PI).toFixed(1) + 'deg)'; disc.style.opacity = NM.range(p, 0, 0.2); }, { ease: 'out' });
        return at + o.dur * 1.4;
      }
      const turns = o.mode === 'edge-spin' ? 540 + 90 : 720;
      tl.add(at, o.dur, p => { disc.style.transform = 'rotateY(' + (turns * (1 - p)).toFixed(1) + 'deg) scale(' + (0.6 + 0.4 * p).toFixed(3) + ')'; disc.style.opacity = o.mode === 'edge-spin' ? 1 : NM.range(p, 0, 0.25); }, { ease: 'out' });
      return at + o.dur;
    },
    demo(cell, v, tl) {
      cell.style.background = T.white;
      const H = cell.clientHeight, c = NM.center(cell);
      if (v === 'roll') {
        const line = NM.el('div', { dir: 'rtl', style: { display: 'flex', alignItems: 'center', gap: '12px', fontFamily: T.font, fontSize: px(H * 0.16), fontWeight: 300, color: T.ink } }, c);
        NM.el('span', { text: 'رحلتك' }, line); const slot = NM.el('span', { style: { display: 'inline-block', width: px(H * 0.22), height: px(H * 0.22) } }, line); NM.el('span', { text: 'معك' }, line);
        const disc = U.disc(slot, { d: H * 0.22 }); NM.run('medallion', disc, { mode: v }, tl, 0.3);
      } else { const disc = U.disc(c, { d: H * 0.42 }); NM.run('medallion', disc, { mode: v }, tl, 0.3); }
      return 1.8;
    },
  });

  // OB03 slab stack drift: glossy service cards drift behind a title
  NM.def('slabs', {
    family: 'Objects', entries: ['OB03'], variants: ['diagonal', 'vertical'],
    defaults: { mode: 'diagonal', dur: 6, speed: 0.12 },
    make(plane, o, tl, at) {
      const slabs = Array.from(plane.children), H = plane.parentNode.clientHeight, W = plane.parentNode.clientWidth, n = slabs.length, span = (o.mode === 'diagonal' ? 1.4 : 1.2) * H;
      tl.add(at, o.dur, (p, raw, local) => {
        const t = Math.max(0, local);
        slabs.forEach((s, i) => { let y = ((i / n) * span + t * o.speed * H) % span - span * 0.25; s.style.transform = 'translate(' + (o.mode === 'diagonal' ? (-y * 0.55).toFixed(1) : 0) + 'px,' + (-y).toFixed(1) + 'px)'; });
      }, { ease: 'linear' });
      return at + o.dur;
    },
    demo(cell, v, tl) {
      cell.style.background = T.ink; cell.style.overflow = 'hidden';
      const W = cell.clientWidth, H = cell.clientHeight, host = NM.box(cell, { perspective: px(W * 1.5) });
      const plane = NM.el('div', { style: { position: 'absolute', left: v === 'diagonal' ? '40%' : '30%', top: '30%', width: '40%', height: '60%', transformStyle: 'preserve-3d', transform: v === 'diagonal' ? 'rotateX(50deg) rotateZ(-35deg)' : 'rotateX(40deg)' } }, host);
      const cols = [T.teal, T.gold, T.rose, T.deepBlue, T.green, T.lilac];
      ['الروضة', 'عربات', 'القبلة', 'الصلاة', 'نسك', 'الزيارة'].forEach((n, i) => NM.el('div', { text: n, dir: 'rtl', style: { position: 'absolute', left: 0, right: 0, top: 0, height: px(H * 0.24), borderRadius: '12px', background: 'linear-gradient(160deg,' + NM.mix(cols[i], '#ffffff', 0.25) + ',' + cols[i] + ')', boxShadow: '0 10px 24px rgba(0,0,0,0.45)', color: '#fff', fontFamily: T.font, fontSize: px(H * 0.07), padding: '8px 12px', boxSizing: 'border-box' } }, plane));
      NM.text(NM.center(cell), 'خدماتك في مكان واحد', { fontSize: px(H * 0.11), color: '#fff', fontWeight: 400, textShadow: '0 2px 18px rgba(0,0,0,0.6)' });
      NM.run('slabs', plane, { mode: v, dur: 5 }, tl, 0); return 5;
    },
  });

  // OB04 card carousel: permit, ticket and Nusuk cards cycle (vertical with reflections, or fanned)
  NM.def('cards3d', {
    family: 'Objects', entries: ['OB04'], variants: ['vertical', 'fan'],
    defaults: { mode: 'vertical', step: 0.4, hold: 0.5 },
    make(cards, o, tl, at) {
      const n = cards.length, gap = (cards[0].offsetHeight || 60) * 0.62;
      if (o.mode === 'fan') {
        cards.forEach((c, i) => { const r = (i - (n - 1) / 2) * 12; tl.add(at + i * 0.06, 0.5, p => { c.style.transform = 'translateX(' + ((i - (n - 1) / 2) * 34 * p).toFixed(1) + 'px) rotate(' + (r * p).toFixed(2) + 'deg)'; }, { ease: 'out' }); });
        return at + (n - 1) * 0.06 + 0.5;
      }
      const steps = o.steps || n - 1;
      const pos = (k) => cards.forEach((c, i) => { const d = i - k, ad = Math.abs(d); c.style.transform = 'translateY(' + (d * gap).toFixed(1) + 'px) translateZ(' + (-ad * 60).toFixed(1) + 'px) rotateX(' + (-d * 14).toFixed(1) + 'deg)'; c.style.opacity = Math.max(0, 1 - ad * 0.45); c.style.zIndex = 10 - Math.round(ad * 2); });
      pos(0);
      for (let s = 0; s < steps; s++) tl.add(at + s * (o.step + o.hold), o.step, p => pos(s + p), { ease: 'inOut', fill: s ? 'forwards' : 'both' });
      return at + steps * (o.step + o.hold);
    },
    demo(cell, v, tl) {
      cell.style.background = 'linear-gradient(180deg,' + T.charcoal + ',' + T.ink + ')';
      const H = cell.clientHeight, w = H * 0.62, h = w * 0.6, c = NM.center(cell, { perspective: px(H * 3), transformStyle: 'preserve-3d' }), cards = [];
      const specs = [['تصريح الروضة', T.teal], ['عربات العمرة', T.gold], ['بطاقة نسك', T.graphite], ['تصريح العمرة', T.rose]];
      const stack = NM.el('div', { style: { position: 'relative', width: px(w), height: px(h), transformStyle: 'preserve-3d' } }, c);
      specs.forEach(s => cards.push(NM.el('div', { text: s[0], dir: 'rtl', style: { position: 'absolute', inset: 0, borderRadius: '12px', background: 'linear-gradient(150deg,' + NM.mix(s[1], '#ffffff', 0.2) + ',' + s[1] + ')', border: '1px solid ' + NM.rgba('#ffffff', 0.2), color: '#fff', fontFamily: T.font, fontSize: px(h * 0.16), padding: '10px 12px', boxSizing: 'border-box', WebkitBoxReflect: v === 'vertical' ? 'below 3px linear-gradient(transparent 62%, rgba(255,255,255,0.22))' : 'none' } }, stack)));
      NM.run('cards3d', cards, { mode: v }, tl, 0.3); return v === 'fan' ? 1.4 : 3.2;
    },
  });

  // OB05 extruded slab fly-by (the eight-point star or a feature icon; never the logo)
  NM.def('extrude', {
    family: 'Objects', entries: ['OB05'], variants: ['fly-by'],
    defaults: { dur: 1.6, depth: 14 },
    make(obj, o, tl, at) {
      const host = obj.parentNode; host.style.perspective = px(obj.offsetWidth * 4);
      tl.add(at, o.dur, p => { obj.style.transform = 'translateX(' + ((0.5 - p) * obj.offsetWidth * 1.4).toFixed(1) + 'px) rotateY(' + (-50 + 100 * p).toFixed(1) + 'deg) rotateX(' + (14 - 10 * p).toFixed(1) + 'deg)'; }, { ease: 'inOut' });
      return at + o.dur;
    },
    demo(cell, v, tl) {
      cell.style.background = 'radial-gradient(70% 80% at 50% 45%,' + T.deepBlue + ',' + T.ink + ')';
      const H = cell.clientHeight, s = H * 0.56, c = NM.center(cell);
      const obj = NM.el('div', { style: { position: 'relative', width: px(s), height: px(s), transformStyle: 'preserve-3d' } }, c);
      const depth = 14;
      for (let i = depth; i >= 0; i--) {
        const svg = NM.svg('svg', { viewBox: '0 0 100 100', width: s, height: s, style: 'position:absolute;inset:0;transform:translateZ(' + (-i * 1.6).toFixed(1) + 'px)' }, obj);
        NM.svg('path', { d: NM.star8(50, 50, 46), fill: i === 0 ? T.longing : NM.mix(T.illumination, T.ink, 0.25 + 0.4 * i / depth) }, svg);
        if (i === 0) NM.svg('path', { d: NM.star8(50, 50, 30), fill: 'none', stroke: NM.rgba('#ffffff', 0.7), 'stroke-width': 2.5 }, svg);
      }
      NM.run('extrude', obj, {}, tl, 0.2); return 2;
    },
  });

  // OB06 object out of the screen: a ticket leaves the phone (or drops into it)
  NM.def('popout', {
    family: 'Objects', entries: ['OB06'], variants: ['pop-out', 'drop-in'],
    defaults: { mode: 'pop-out', dur: 0.5 },
    make(obj, o, tl, at) {
      const out = o.mode === 'pop-out', lift = (o.lift || 0.55) * obj.offsetHeight;
      tl.add(at, o.dur, p => {
        const k = out ? p : 1 - p;
        obj.style.transform = 'translateY(' + (-lift * k).toFixed(1) + 'px) scale(' + (0.86 + 0.26 * k).toFixed(3) + ') rotate(' + (-4 * k).toFixed(2) + 'deg)';
        obj.style.boxShadow = '0 ' + px(6 + 26 * k) + ' ' + px(12 + 40 * k) + ' rgba(7,8,8,' + (0.12 + 0.18 * k).toFixed(2) + ')';
        obj.style.opacity = out ? 1 : NM.range(p, 0, 0.3);
      }, { ease: out ? 'settle' : 'out' });
      return at + o.dur;
    },
    demo(cell, v, tl) {
      cell.style.background = T.ivory; cell.style.overflow = 'hidden';
      const H = cell.clientHeight, ph = U.phone(cell, { w: H * 0.4, dy: H * 0.18, title: 'حجوزاتي' });
      const t = U.ticket(cell, { w: H * 0.62, ground: '#fff' });
      t.style.left = '50%'; t.style.top = '50%'; t.style.zIndex = 10; t.style.marginLeft = px(-t.W / 2); t.style.marginTop = px(-t.H / 2 + H * 0.12);
      NM.run('popout', t, { mode: v, lift: 0.9 }, tl, 0.4); return 1.4;
    },
  });

  // OB07 pleated slats with light falling across (mashrabiya-like, in DL colours)
  NM.def('slats', {
    family: 'Objects', entries: ['OB07'], variants: ['vertical', 'horizontal'],
    defaults: { mode: 'vertical', dur: 2.4 },
    make(light, o, tl, at) {
      const hz = o.mode === 'horizontal';
      tl.add(at, o.dur, p => { light.style.transform = hz ? 'translateY(' + (-60 + 120 * p).toFixed(1) + '%)' : 'translateX(' + (60 - 120 * p).toFixed(1) + '%)'; light.style.opacity = Math.sin(Math.PI * Math.min(1, p * 1.05)); }, { ease: 'inOut' });
      return at + o.dur;
    },
    demo(cell, v, tl) {
      const hz = v === 'horizontal', deg = hz ? '180deg' : '90deg';
      cell.style.background = 'repeating-linear-gradient(' + deg + ',' + T.illumination + ' 0,' + T.longing + ' 9px,' + NM.mix(T.illumination, T.ink, 0.35) + ' 18px)';
      const light = NM.el('div', { style: { position: 'absolute', inset: '-20%', background: 'radial-gradient(40% 60% at 50% 50%,' + NM.rgba('#fff7e6', 0.75) + ',transparent 70%)', mixBlendMode: 'screen', opacity: 0 } }, cell);
      NM.el('div', { style: { position: 'absolute', inset: 0, background: 'linear-gradient(180deg,transparent 40%,' + NM.rgba(T.ink, 0.45) + ')' } }, cell);
      NM.run('slats', light, { mode: v }, tl, 0.2); return 2.8;
    },
  });
})(window.NM);
