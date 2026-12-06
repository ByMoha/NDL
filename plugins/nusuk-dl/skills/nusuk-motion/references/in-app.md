# In-app motion (Proposed wording; the values are M8's)

Films may be expressive; the app may not. These are the only motions from the catalogue that ship in the app, with their DL token. Everything else in `catalogue.md` is video only. The tokens are DESIGN.md › M8 › Motion; this page adds nothing to them.

## Tokens

| Token | Value | Use |
|---|---|---|
| press | 100 ms | press, toggle, chip select, thikr count |
| ui | 250 ms | sheets, tabs, accordions, page dots, a seal, a gate status |
| page | 400 ms | page and hero, a changed total, the qibla needle, the prayer arc |
| ease-out | cubic-bezier(0, 0, .2, 1) | arrivals |
| ease-in | cubic-bezier(.4, 0, 1, 1) | exits |
| ease-in-out | cubic-bezier(.4, 0, .2, 1) | moves |

No resting loops. An attention cue plays once, under 5 s, and again only for a new reason. Only a wait indicator loops, and only while the wait lasts. Reduce Motion: no travel, parallax or auto-advance; movement becomes a short fade.

## Prototypes: navigation and sheets simulate iOS (M13, DL-44)

M8's tokens are for component interactions. Navigation and sheet presentation in prototypes simulate native iOS instead, with the values M13 records: the screen beneath moves 30 % and dims 10 %; the edge swipe commits at 35 % or on a flick; sheets rise in 500 ms; easing `cubic-bezier(.32, .72, 0, 1)`; a cross-fade under Reduce Motion. In native apps these come from the platform for free. What changes inside a sheet is M8 (UI09, 250 ms).

## What may ship in the app

| ID | Motion | In app |
|---|---|---|
| TY01 | Word stagger rise | onboarding hero only: 400 ms, no stagger elsewhere |
| TY03 | Typewriter with caret | typing indicator only while the wait lasts |
| TY06 | Blur in / blur out | no blur on in-app text; a 250 ms fade |
| TY08 | Number count-up | 400 ms for a changed total |
| UI01 | Dropdown and option walk | 250 ms |
| UI02 | Chip select | 100 ms |
| UI03 | Button enable sweep | 250 ms, once per state change |
| UI04 | CTA press | 100 ms |
| UI06 | Tab underline slide | 250 ms |
| UI09 | Sheet content morph | 250 ms |
| UI15 | Skeleton to content | 250 ms |
| UI17 | Thinking dots and streamed answer | wait loop only |
| DA05 | Tooltip pop | 100–250 ms |
| NU01 | Tawaf circuit ring | 400 ms per change, counter-clockwise |
| NU03 | Prayer arc | 400 ms |
| NU04 | Qibla settle | 400 ms, one small overshoot at most, then still |
| NU05 | Permit issued seal | 250 ms, no confetti |
| NU16 | Journey step rail | 250 ms |
| NU18 | Thikr bead ripple | 100 ms, no streaks or scores |
| NU19 | Genuine hold timer | real time, only for a real hold |
| NU21 | Gate status flip | 250 ms, live data only |

## Web prototypes: `motion.css`

Link it after the DL `tokens.css`. Classes: `nm-enter`, `nm-enter-page`, `nm-enter-side` (from the reading side), `nm-fade-in`, `nm-exit`, `nm-stagger` (four children at most), `nm-sheet-in` / `nm-sheet-out` (the iOS sheet values above), `nm-expand`, `nm-press`, `nm-select`, `nm-enabled` (one sweep), `nm-tabular`, `nm-updated` (a soft tint, never red or green), `nm-attention` (once), `nm-waiting-dots` and `nm-loading` (remove when the wait ends), `nm-complete` (worship completions: a calm fade). Reduce Motion is handled in the file. Prototypes keep simulating native iOS transitions for navigation (M13, DL-44); these classes are for component interactions.

## iOS (SwiftUI)

- Curves: `.timingCurve(0, 0, 0.2, 1, duration: 0.25)` (ease-out), `.timingCurve(0.4, 0, 1, 1, duration: 0.1)` (ease-in), `.timingCurve(0.4, 0, 0.2, 1, duration: 0.4)` (ease-in-out). Keep the DL durations; do not swap in springs where the token is a curve.
- Reduce Motion: `@Environment(\.accessibilityReduceMotion) var reduceMotion`; when true, replace movement with `.opacity` transitions and skip parallax. UIKit: `UIAccessibility.isReduceMotionEnabled`.
- Native controls stay native (M10): system sheets, navigation pushes and pickers keep their system motion.

## Android (Compose)

- Curves: `tween(250, easing = CubicBezierEasing(0f, 0f, 0.2f, 1f))`, `tween(100, easing = CubicBezierEasing(0.4f, 0f, 1f, 1f))`, `tween(400, easing = CubicBezierEasing(0.4f, 0f, 0.2f, 1f))`.
- Respect the system animation scale: when the user turns animations off, `ValueAnimator.areAnimatorsEnabled()` returns false (API 26+); skip movement and show the end state.
- Material motion is fine for system components; Nusuk components use the DL tokens above.

## Reviewing motion in a design

Use `review-animations` (vendored from Emil Kowalski) for the craft review, then check against this page: is the motion in the table, at its token, once, with a Reduce Motion fallback, and does it show a real state change?
