# ChatNationality  ·  *Proposed*

Conversation flow · Nationality: the pill opens the search; the chosen country shows its flag with remove. Figma's Add More and Two Added are hidden variants, not coded.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat Nationality — _Chat Nationality `80773:8121` · Status=Default `80773:8122` · Status=Single (code: filled) `80773:8130` · Status=Submitted (code: answered) `80773:8166`.  
**Code today:** `NusukChat.ChatNationality` in nk-chat.js (built with: Question shell · 44 pill (Buttons/Surface/Reject = Surface/02 Ivory, radius full) with earth (Figma icon), DL Country Flags 24 × 18, search-01, cancel-01 · search list · DL CTA Primary SM).

## Props

| Prop | Notes |
|---|---|
| `status` | "default" \| "filled" \| "answered" |
| `value` | (a FLAGS code, e.g. "ma") |
| `error` |  |
| `onConfirm` | (code, name) |
| `onEdit` |  |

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
