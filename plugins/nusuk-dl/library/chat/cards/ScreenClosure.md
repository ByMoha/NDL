# ScreenClosure  ·  *Proposed*

Companion visit notes (Screen closure): gradient header with the bot, a white notes card with 44 image icons, and the Ask Nusuk card (Proposed in Figma). Figma 6 Dec 2026.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › Screen closure (Companion visit notes) — Screen closure `80852:64821` · Screen closure icons `80852:64844`.  
**Code today:** `NusukChat.ScreenClosure` in nk-chat.js (built with: Header: _NoticeBar Master, gradient Surface/shade 2 → Surface/Screen BK, radius 18/18/0/0, padding 18/18/48/18, bot 38, Regular/Notes/One Alerts/Text/Reject + Regular/Body/Two · Notes: Surface/01 White, radius 18, padding 26/18/32/18, gap 18, items gap 12, Regular/Body/Two Text/Content, 1px Ivory divider · Ask Nusuk (Proposed): Body 1, Notes 1 Text/Note, DL CTA Secondary XS ×3, DL CTA Secondary MD Icon=Left customer-support).

## Props

| Prop | Notes |
|---|---|
| `content` | optional {lead, title, items: [{icon: permit\|clock\|calendar\|person, text}]} |
| `ask` | optional false \| {title, sub, questions[], help} |
| `onAsk` | (text, i) |
| `onHelp` |  |
| `location` |  |
| `motion` |  |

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
