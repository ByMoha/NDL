# The Nusuk Companion in motion (Proposed)

Read this whenever a film, a prototype or a screen shows the Nusuk Companion. The rules are DESIGN.md › M7 and the DL's `04-brand.md` › Nusuk Companion; the timing is M8 (`in-app.md`). This page adds no rule of its own: it says how those rules move.

The Nusuk Companion is Nusuk personified. It refuses to be a chat assistant, a floating bubble, a mascot, a launcher or a spiritual guide, and it has three beats and no fourth: **nudge**, **hand off**, **step back**. Motion follows the same limits: it moves only on a beat, and never to decorate.

## Never

- No movement at rest in the app: no floating, bobbing, breathing glow, pulse or idle orbit (LP05 and LP07 around it are refused). A face that moves on every screen is a resting loop (M8).
- It doesn't follow the scroll, fly between screens or ride a sheet. A hand-off is the service's own transition.
- No motion on spiritual screens (prayer, athkar, Quran, rites): there it is present only, so its mark sits still and never animates in.
- It doesn't appear on a rejection or a failure (the institutional hat has no face), and never in an in-app campaign (the marketing hat has no in-app reach).
- No sparkle, confetti, coin or celebration around it, and no wink. A completed step is acknowledged by the service, not by the Companion.

## The three beats in the app

| Beat | What moves | Token (M8) | Reduce Motion |
|---|---|---|---|
| Nudge | The Nudge above the bottom navigation enters once, at a flow boundary: 8 px rise and fade (`nm-enter`). The bot looks toward the line once, then holds | `ui` 250 ms, ease-out | Fade only; eyes centred |
| Hand off | The tap opens the owning service with its state filled: the platform's push or sheet (simulated iOS values in prototypes, system motion in native). The nudge leaves with the screen it was on | Push or sheet (M13, DL-44) | System default |
| Step back | Inside the service it is identity only: `NusukBot` sits still at the end of a section header; a nudge that is no longer true exits | Exit: `press` 100 ms, ease-in (`nm-exit`) | Fade only |

One nudge at a time. A second nudge waits for the next flow boundary; it never stacks or replaces the first mid-task.

## The face

- Faces come from Figma's `_Eyes` set (🧑‍🚀 Nusuk Companion, `72465:56`); the chat lane's `Bot` draws each one with `expression` (`NusukChat.EXPR`, NusukChat 2.11.0): Neutral, Smile, Calm, Unsure, Thinking, Look Up and Look Down, turned left, front, right, up or down. Never draw a new one.
- Pick one face per moment: Neutral or Calm by default; Smile when a logistical step the guest asked for is ready; Thinking only while the guest waits on Nusuk (a wait may move, M8); Unsure only beside the support door.
- In the app the eyes hold still and look once toward new content when it arrives. The chat lane's `Bot` defaults to `motion: "live"` (idle glances and blinks): in app screens use `"static"` until Q-D49 is answered. Reduce Motion always holds the centre frame.
- In films a blink or a glance may punctuate a nudge or a hand-off. Never during a worship shot.

## The forms

- Makkah (gold hexagon) for Makkah services and moments, Madinah (green dome) for Madinah. The Muslim form (eight-point star in Court Fabrics lavender) only where Q-D45 allows; Figma's use cases put it on daily-worship screens and on Nusuk AI.
- Use Figma's vectors (Nusuk Bot `72465:49`, Companion BG `72494:1237`). Never redraw, re-colour, extrude or render it as a 3D mascot, and never put it in a watercolour.

## In films

- Feature intro films and the app overview film show the app as it behaves: the Companion appears the way it does in the app, one beat at a time, at most once per scene. The guest and the service lead; it never narrates or hosts.
- Social and campaign films may give it more room (the marketing hat is fullest on owned channels), but it still never prays, preaches, rules or celebrates worship.
- Catalogue motions that fit: its one line with TY01 Word stagger rise or TY04 Word append; UI16 Focus callout to point at the nudge; UI05 Button becomes the screen for the hand-off; TR09 Shrink away or TR06 Blur crossfade as it steps back. DA02 Follower dashed line (preset `companion`) has nothing to do with it.

## Check before you ship

- Every Companion motion is one of the three beats, at a flow boundary.
- Nothing about it moves at rest in the app; Reduce Motion leaves a fade and centred eyes.
- No motion on spiritual screens, rejections or in-app campaigns.
- Its form matches the place, from Figma's vectors.
- Arabic first: its line follows the nudge's reading order and mirrors with the layout.
