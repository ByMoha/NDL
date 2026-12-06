---
name: nusuk-motion
description: "Nusuk motion library and film renderer (Proposed). Makes feature intro videos, the app overview film, 2×2, 2×3 and 3×3 grid reels and in-app motion with real DL components: 104 presets for every usable motion in the catalogue (kinetic Arabic type, UI choreography, data, camera, objects, light, transitions, brand moments, Nusuk rituals such as tawaf, sa'ee, qibla and prayer times), rendered frame-exact to MP4. Use when asked for a product video, feature intro, promo, reel, launch film, motion study, animated walkthrough, storyboard or shot list for Nusuk, 'animate this screen', 'make a video of the feature', which duration or easing to use in the app, or to review motion in a Nusuk design, prototype or film."
---

# Nusuk motion

**Status: Proposed** (DESIGN.md 3.10.0). The engine, presets and rules are proposals until the DL team adopts them; in-app values come from M8 and are not new.

What is here:

| Path | What it is |
|---|---|
| `engine/nm.js` | The engine in one file: timeline, 104 presets, scene transitions, the film kit for DL components. Every frame is a pure function of time. |
| `gallery.html` | Every catalogue entry playing, with its variants; 2×2, 3×2 and 3×3 views like the reference reel. Open it in a browser. |
| `render/render.mjs` | Scene page → MP4 (H.264, yuv420p), poster, contact sheet, stills, preview server. Offline: fonts are bundled. |
| `templates/` | `feature-intro.html` (five scenes, 9:16) and `grid-reel.html` (2×2 with an end card). Copy, then edit the marked lines. |
| `examples/` | `golf-carts-intro.html` (Golf Carts v2, 9:16) and `reel-2x2.html` (four services, 16:9). |
| `motion.css` | The M8 tokens and the in-app patterns for web prototypes, with Reduce Motion. |
| `references/` | `catalogue.md` (119 motions, verdicts, presets), `rulebook.md`, `in-app.md`, `api.md`, `brief-template.md`, `storyboard-template.md`, `flagship-pack.md`, `qa.md`, `sources.md`, `companion.md` (the Nusuk Companion's three beats as motion). |
| `tools/` | `build.mjs` (rebuild `nm.js`, the catalogue and the coverage check after editing a preset) and `check.mjs` (builds and seeks every variant, loads every scene). |

## Choose the route first

- **Code-rendered film** (this skill): feature intros, grid reels, store previews, internal demos, motion specs. Real DL components, exact tokens, rebuilt in minutes when the design changes.
- **Crafted flagship** (`references/flagship-pack.md`): the app overview film for launches and events. The pack gives the brief, the storyboard, the shot list with catalogue IDs and what a studio must film or model (live action BR04, 3D OB05, illustration NU07). Code renders an animatic of it first.
- **In-app motion**: `references/in-app.md` and `motion.css`. Only entries whose *In app* column has a token may ship in the app; everything else is video only.
- **The Nusuk Companion** (`references/companion.md`), in a film or on a screen: it moves only on its three beats (nudge, hand off, step back), never at rest in the app, never on spiritual screens, and only from Figma's forms and faces.

## Make a film, in this order

1. **Brief before pixels** (`references/brief-template.md`). Person first: who it is for, what they worry about, how the feature answers it, and the one screen moment that proves it. A film without that line is not started.
2. **Write the film's rules** (ideation → adaptation, `references/rulebook.md` § 2): what you take from the references and what you change for Nusuk; one font, two accent colours at most, the object centred, every animation showing a real feature. Then the storyboard (`references/storyboard-template.md`): one idea per scene, 1.5–3 s shots, the catalogue ID of every motion.
3. **Build from a template.** Pick motions in `references/catalogue.md` (see them in `gallery.html`); never an **avoid**. Use the DL components through `NM.kit` (`K.device`, `K.two`, `K.ui`), not drawings of them; preset demos are stand-ins for gallery and animatics. Copy from `nusuk-content-writer` and `nusuk-voice-rules`.
4. **Preview and check stills:** `node render/render.mjs scene.html --serve` (open the URL) and `--stills 2,6.5,11` for frames to look at.
5. **Render:** `node render/render.mjs scene.html --format 9x16 --poster 6 --sheet 16` → `scene-9x16.mp4`, a poster PNG and a contact sheet. Formats: 16x9, 9x16, 1x1, 4x5. Exit codes name what is missing (fonts 3, library 4, scene error 5, a tool 2).
6. **QA** (`references/qa.md`): read the contact sheet, then the rules, Arabic, timing and frame purity. Fix and render again; never ship a frame you have not looked at.
7. **Deliver** the MP4, poster and sheet, and say plainly which data and copy are illustrative.

## Rules that are never traded

- **Silence is the default.** No melodic music: the sound brand uses no melodic instruments. Until its assets exist, films are silent; then only its own sounds: the M12 sonic mnemonic with the logo moment (video intros, brand-film opens), the social intro and outro stings, and vocal or textural brand-film beds. Narration only when the brief asks for it, with burned-in Arabic captions.
- **Worship stays dignified.** Nothing celebratory on a rite or its completion: no confetti, bursts, sparkles or streaks; tawaf runs counter-clockwise; sacred places stay abstract until the visual-system rules and Shariah review clear an illustration.
- **The logo is never animated in parts.** It fades in or a mask reveals it, from the brand files, with its clear space; never spun, flipped, extruded, assembled, outlined or boxed (DESIGN.md › Logo).
- **Trust (M4).** No manufactured urgency: a timer only for a real hold, scarcity only when true, no red/green alarm flashing, no ranks, rewards or money spectacle. Data on screen is real, or the film says it is illustrative. An AI answer shown is one the service gives.
- **Type and language.** IBM Plex Sans Arabic, Light and Regular only (DL-38). Arabic moves by whole words, never letters. MSA, Western digits, no «تم». Arabic reads from the right: words enter from the right, grids start top right.
- **Tempo.** Films run 1.5–2× the app tokens (100 / 250 / 400 ms); shots 1.5–3 s; cut where a motion or a phrase ends. Ease-out arrivals, ease-in exits, ease-in-out moves; one small overshoot at most, never on worship content.
- **Reduce Motion (M10)** in anything interactive: no parallax, no auto-advance, movement becomes a short fade; auto-motion stops within 5 s.

## Engine in one screen

```html
<script src="/nm/engine/nm.js"></script>   <!-- served by render.mjs; /library/ is the DL -->
<script>
const K = NM.kit;
NM.film({ format: '9x16', bg: NM.tok.ivory, scenes: [
  { dur: 2.6, bg: NM.tok.ink, transition: { type: 'blurScale', dur: 0.4 },
    build(layer, tl) { NM.run('opener', NM.box(layer), { kicker: 'نقدّم لكم', name: 'عربات العمرة' }, tl, 0.15); } },
  { dur: 4.6, build(layer, tl) {
      const cam = K.cam(layer), dev = K.device(cam, { scale: 1.62, content: (h, D) => h(D.Button, { kind: 'primary' }, 'متابعة') });
      NM.run('device', dev, { mode: 'rise' }, tl, 0.2); } },
] });
</script>
```

`NM.run(preset, target, options, tl, at)` adds a motion at `at` seconds and returns its end. `NM.grid({ layout: '2x2' | '2x3' | '3x2' | '3x3', cells, outro })` makes a reel. Animate a camera box (`K.cam`), never the scene layer: transitions own it. Full API: `references/api.md`.

## Work with the other skills

- `nusuk-design-language`: components, tokens, M8 Motion, M10 accessibility, the logo rules. The films mount its library.
- `nusuk-ux` for the flow a film shows; `nusuk-content-writer` and `nusuk-voice-rules` for every word on screen.
- `nusuk-visual-system` for any illustration (NU07 bloom reveals one; the film never paints sacred places itself).
- `gestures`, `apple-design` and `review-animations` for in-app interaction motion and its review; this skill owns films and the catalogue.
- `nusuk-feature-handoff` when a film or a motion spec goes to development with the feature.

## Requirements

Node 18 or later, Playwright with Chromium (`npm i -D playwright && npx playwright install chromium`) and ffmpeg on the PATH. IBM Plex Sans Arabic Light and Regular ship in `engine/fonts` (SIL OFL 1.1). The renderer blocks every request outside its three mounts, so a render looks the same on every machine.
