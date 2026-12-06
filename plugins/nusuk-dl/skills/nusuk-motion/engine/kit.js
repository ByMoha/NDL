/* nusuk-motion · film kit: real DL components inside films (Device, two-state swaps, titles, camera boxes).
   Needs the DL library (React + components/bundle.js). Rule: animate a camera box inside a scene layer, never the
   layer itself (scene transitions own the layer's transform, opacity, filter, clip and mask). */
(function (NM) {
  'use strict';
  const T = NM.tok, px = v => Math.round(v) + 'px';
  const K = NM.kit = {};

  // a camera box inside a scene layer: push, pan and zoom it (CA03, CA04, CA09)
  K.cam = layer => NM.box(layer, { transformOrigin: '0 0' });

  // the DL Device (screen 402 × 874, 426 × 898 with its 12 px bezel) at `scale`, centred (x, y: px offsets of the centre); content(h, NDL) → React element
  K.device = function (parent, o) {
    o = o || {};
    const s = o.scale || 1.6, bz = o.bezel === false ? 0 : 24, W = (402 + bz) * s, H = (874 + bz) * s;
    const wrap = NM.el('div', { class: 'nm-device', style: { position: 'absolute', left: '50%', top: '50%', width: px(W), height: px(H), marginLeft: px(-W / 2 + (o.x || 0)), marginTop: px(-H / 2 + (o.y || 0)), transformOrigin: '50% 50%' } }, parent);
    // absolute and left-to-right so an RTL page cannot right-align the scaled box inside the wrapper
    const inner = NM.el('div', { dir: 'ltr', style: { position: 'absolute', left: 0, top: 0, width: (402 + bz) + 'px', height: (874 + bz) + 'px', transform: 'scale(' + s + ')', transformOrigin: '0 0' } }, wrap);
    NM.mount(inner, 'Device', Object.assign({ width: 402, height: 874, dir: 'rtl', lang: 'ar', time: '9:41', bezel: o.bezel !== false }, o.device || {}), o.content ? o.content(NM.h, window.NDL) : null);
    wrap.q = key => inner.querySelector('[data-nm="' + key + '"]');
    wrap.scale = s;
    return wrap;
  };
  // mount any DL tree into an element: K.ui(el, (h, NDL) => …)
  K.ui = function (el, fn) { NM.mount(el, function Root() { return fn(NM.h, window.NDL); }, {}); el.q = key => el.querySelector('[data-nm="' + key + '"]'); return el; };

  // two states of one component stacked in one slot (unselected → selected); animate with K.toB
  K.two = function (key, Comp, a, b, style) {
    const h = NM.h;
    return h('div', { 'data-nm': key, style: Object.assign({ position: 'relative' }, style || {}) }, h(Comp, a), h('div', { 'data-nm-b': '', style: { position: 'absolute', inset: 0, opacity: 0 } }, h(Comp, b)));
  };
  K.toB = function (slot, tl, at, dur) { const b = slot.querySelector('[data-nm-b]'); tl.add(at, dur || 0.15, p => { b.style.opacity = p; }, { ease: 'out' }); return at + (dur || 0.15); };
  // a tagged wrapper so a part of a DL tree can be found and moved later
  K.tag = function (key, child, style) { return NM.h('div', { 'data-nm': key, style: style || {} }, child); };

  // a title in a layer: text, { size (fraction of the short side), weight 300|400, color, y (0..1 of height), maxWidth }
  K.title = function (layer, text, o) {
    o = o || {};
    const W = layer.clientWidth, H = layer.clientHeight, S = Math.min(W, H);
    const box = NM.el('div', { style: { position: 'absolute', left: 0, right: 0, top: ((o.y === undefined ? 0.5 : o.y) * 100) + '%', transform: 'translateY(-50%)', display: 'flex', justifyContent: 'center', pointerEvents: 'none' } }, layer);
    return NM.text(box, text, { fontSize: px(S * (o.size || 0.09)), fontWeight: o.weight || 300, color: o.color || T.ink, maxWidth: o.maxWidth || '86%', lineHeight: 1.28 });
  };

  // a design box: build at a fixed base width (480 by default, the gallery's size) and scale it to fill the layer
  K.fit = function (layer, base) {
    base = base || 480; const W = layer.clientWidth, H = layer.clientHeight, k = W / base;
    return NM.el('div', { style: { position: 'absolute', left: 0, top: 0, width: base + 'px', height: (H / k).toFixed(2) + 'px', transform: 'scale(' + k.toFixed(4) + ')', transformOrigin: '0 0', overflow: 'hidden' } }, layer);
  };
  // a preset's gallery demo as a film scene (scaled from the design box)
  K.demo = (name, variant, base) => (layer, tl) => NM.presets[name].demo(K.fit(layer, base), variant, tl);

  // the centre of an element as fractions of a layer (for push-ins on a part of the interface)
  K.focus = function (el, layer) { const r = el.getBoundingClientRect(), L = layer.getBoundingClientRect(); return { fx: (r.left - L.left + r.width / 2) / L.width, fy: (r.top - L.top + r.height / 2) / L.height }; };
})(window.NM);
