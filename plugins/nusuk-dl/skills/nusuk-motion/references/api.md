# Engine API (`engine/nm.js`, 1.0.0)

One file, no build step for users. Sources: `engine/core.js`, `engine/presets/*.js`, `engine/kit.js`; after editing them run `node tools/build.mjs`.

## The model

A film is a pure function of time. Every motion is a track `fn(p)` on a timeline; `tl.seek(t)` computes every element's state for `t` from scratch, so a frame is identical whether you play to it, jump to it or render it (`tools/check.mjs` and the renderer rely on this). No CSS transitions or animations drive anything inside a stage (the engine switches them off there).

## Pages

A scene page loads the DL (for real components) and the engine, then calls `NM.film` or `NM.grid` once. The renderer serves `/` (the page's folder), `/nm/` (this skill) and `/library/` (the DL next to the skills).

```html
<html lang="ar" dir="rtl" data-theme="gold-light">
<link rel="stylesheet" href="/library/tokens.css"><link rel="stylesheet" href="/library/components/bundle.css">
<script src="/library/vendor/react.production.min.js"></script><script src="/library/vendor/react-dom.production.min.js"></script>
<script src="/library/components/bundle.js"></script>
<script src="/nm/engine/nm.js"></script>
```

A page that uses no DL components passes `library: false` to `NM.film` / `NM.grid`, or renders with `--allow-no-library`.

## Films and grids

- `NM.film({ format, fps, bg, scenes, captions, captionStyle, transition, library })` → the renderer API. `format`: `'16x9' | '9x16' | '1x1' | '4x5'` (a `?format=` query overrides it). Each scene: `{ name, dur, bg, build(layer, tl, ctx), transition: { type, dur, …options } }`. `tl` is already shifted to the scene's start, so times in `build` are scene-local. `ctx`: `{ w, h, format, at, dur, stage, index }`.
- `NM.grid({ format, layout: '2x2' | '2x3' | '3x2' | '3x3', gutter, gutterColor, duration, dir: 'rtl' | 'ltr', cells: [{ bg, offset, scenes }], outro: { dur, bg, build, fade } })`. Cells loop their scenes; `offset` staggers their cuts (default `(i × 0.37) mod 1.3` s). The first cell is top right unless `dir: 'ltr'`. `outro` adds a full-frame end card after `duration`.
- `NM.captions(stage, [{ at, dur, text }], tl, { bottom, scrim })`: burned-in captions, Arabic first.

## Motions

- `NM.run(preset, target, options, tl, at)` → end time. `options.mode` picks the variant. Defaults per preset are in `engine/registry.json`.
- `NM.presets[name]`: `{ family, entries, variants, defaults, make(target, o, tl, at), demo(cell, variant, tl) }`. `NM.byEntry('NU01')` finds the preset for a catalogue ID.
- `NM.def(name, spec)` registers a new preset (add it to a `presets/*.js` file, give it `entries` and a `demo`, then `tools/build.mjs` and `tools/check.mjs`).
- `NM.timeline()` → `{ add(at, dur, fn(p, raw, local), { ease, fill }), shift(offset), every(fn(local, abs), from, to), seek(t), duration }`. `fill`: `'both'` (default), `'forwards'` (later tracks on the same element use this, or they overwrite earlier ones before they start), `'none'`.
- `NM.seq(tl, items, at, gap, dur, fn(item, p, i), o)`: a stagger.
- `NM.ease`: `linear`, `out`, `in`, `inOut` (M8), `settle` (one small overshoot), `sine`; `NM.bezier(x1, y1, x2, y2)`.
- `NM.split.words(el)` (Arabic-safe), `NM.split.chars(el)` (refuses Arabic), `NM.split.lines(el)`.

## Scene transitions (`NM.transitions`)

`cut`, `fade`, `blur`, `blurScale`, `shrink`, `shrinkPoint { x, y }`, `whip`, `whipDir { dir: left | right | up | down }`, `push`, `stair { n, dir: up | down, rtl }`, `arch { close }`, `bloom { x, y }`, `flood { colors, points }`. Each is `fn(outgoing, incoming, p, stage, options)`; add your own the same way. Transitions own the scene layers' `opacity`, `transform`, `filter`, `clipPath` and masks: animate a camera box inside the layer instead.

## Film kit (`NM.kit`, needs the DL)

- `K.cam(layer)`: a camera box for `push`, `pan`, `zoomTo`, `inserts`.
- `K.device(parent, { scale, x, y, bezel, device: DeviceProps, content: (h, NDL) => element })` → the wrapper; `wrap.q('key')` finds a tagged part.
- `K.ui(el, (h, NDL) => element)`: mount any DL tree; `el.q('key')`.
- `K.two(key, Component, propsA, propsB, style)`: one slot with two states stacked (unselected and selected, disabled and enabled); `K.toB(slot, tl, at, dur)` crossfades to B. Children go in the props (`children: 'متابعة'`).
- `K.tag(key, element, style)`: tag a part to animate later.
- `K.title(layer, text, { size, weight, color, y, maxWidth })`: a title sized from the frame's short side.
- `K.focus(el, layer)` → `{ fx, fy }` for `push`.
- `K.fit(layer, base = 480)`: a design box scaled to the layer; `K.demo(preset, variant, base)` turns a gallery demo into a scene (animatics, grids).

## Tokens and helpers

`NM.tok` (DL colours, the font stack, `d: { press, ui, page }`, `film`), `NM.formats`, `NM.num(v, { decimals, prefix, suffix, sign })` (Western digits), `NM.mix`, `NM.rgba`, `NM.hex`, `NM.rng(seed)` (deterministic), `NM.el`, `NM.svg`, `NM.svgIn`, `NM.box`, `NM.center`, `NM.text`, `NM.star4`, `NM.star8`, `NM.curve`, `NM.drawable`, `NM.view`, `NM.rect`, `NM.lerpRect`, `NM.logo(tone)` (the brand files), `NM.reduce` (the viewer asked for less motion; previews only).

## Renderer (`render/render.mjs`)

```
node render/render.mjs <scene.html> [--format 16x9|9x16|1x1|4x5] [--fps 30] [--out film.mp4]
  [--audio sound.m4a] [--poster <s>] [--sheet <n>] [--stills s1,s2,…] [--from s --to s]
  [--crf 18] [--preset veryfast] [--allow-no-library] [--serve] [--check]
```

It waits for the fonts and the DL, decodes images, seeks every frame and pipes JPEG frames to ffmpeg (H.264, yuv420p, `+faststart`). Requests outside the three mounts are blocked, so renders are offline and repeatable. Exit codes: 0 ok, 2 a tool is missing (Playwright, Chromium, ffmpeg), 3 fonts, 4 DL library, 5 scene error.
