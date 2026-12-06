# SearchChoose  ·  *Proposed*

Single Choose with a search pill and flag or plain options: Search Country and Search City presets. Figma 6 Dec 2026.

**Status:** Proposed as a variant / prop of DL **OptionCard**.  
**Figma source:** 💬 Chat UI › Search Country / Search City (Single Choose with search) — Search Country `80867:23484` · Search City `80867:23982`.  
**Code today:** `NusukChat.SearchChoose` in nk-chat.js (built with: Search pill: Buttons/Surface/Reject, radius full, 44 high, padding 0/20, Regular/Body/Two + search-01 20 · DL Country Flags 24×18 · DL CTA XS tick-02: Primary when chosen, Secondary otherwise · DL Button Primary MD).

## Props

| Prop | Notes |
|---|---|
| `kind` | "country"\|"city" |
| `any` | SingleChoose prop (options, selected, search, onConfirm) |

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
