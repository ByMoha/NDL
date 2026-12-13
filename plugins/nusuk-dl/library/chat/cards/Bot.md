# Bot  ·  *Proposed*

Bilal, the Nusuk companion (was Nusuk Bot; NusukChat.Bilal): Makkah, Madinah and Muslim (8-point star, new in 🧑‍🚀 Nusuk Companion), live eyes or one of 16 _Eyes expressions. DL source: 🧑‍🚀 Nusuk Companion (YGxfKOOJZt2WjLGE0AaAnZ); 💬 Chat UI keeps local copies.

**Status:** Proposed as a new DL component.  
**Figma source:** 🧑‍🚀 Nusuk Companion › Bilal (was Nusuk Bot) · _Eyes · _Eye (DL source); 💬 Chat UI keeps local copies named Nusuk Bot (Location=Makkah 80559:28820, Madina 80559:28823, _Eyes 80559:28826) — Type=Makkah (DL) `72465:50` · Type=Madina (DL) `72465:53` · Type=Muslim (DL) `72465:97` · _Eyes (DL, 16 expressions) `72465:56` · _Eye (DL, 15 shapes) `72492:65`.  
**Code today:** `NusukChat.Bot` in nk-chat.js (built with: Gold body = surface-longing → surface-shade-4 (gold) · green body #288A42 → #E0FAD1 (not DL tokens) · glow + 4px layer blur · ⚠ section "Beta – Do Not Use").

## Props

| Prop | Notes |
|---|---|
| `location` | "makkah"\|"madinah"\|"muslim" |
| `expression` | optional one of NusukChat.EXPR (neutral-left/front/right, smile-…, calm-front/right, unsure-…, thinking-right, look-up, look-up-right, look-down, expression10; static) |
| `size` | (24) |
| `motion` | "live" (default: follows pointer, idle glances + blinks) \| "prototype" \| "sequence" \| "static" |
| `frame` | (static) |
| `mirror` |  |
| `label` |  |
| `eyes` | false (the 12×14 mark in a user question row, 17 Nov) |

## Use

- Inside Nusuk AI chat answers, in the bubble or question card it is shown in today.

## Don't

- Do not restyle: colour, type, radius and spacing come from DL tokens and the proposed `chat-*` tokens.
- Do not use outside chat until the DL review confirms the scope.

## Accessibility

- Arabic first, mirrored with logical properties; numbers isolated in RTL.
- Focus ring: border-thick ink with the proposed focus offset; targets ≥ 44 px (48 for primary actions).

## You provide

The content (labels, values, images from the CMS) and the container. Colour, type, radius and spacing come from the tokens and are not props.
