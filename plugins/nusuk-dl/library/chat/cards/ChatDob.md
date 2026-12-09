# ChatDob  ·  *Proposed*

Conversation flow · Date of birth question; the platform date picker fills a Select field.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat DOB — _Chat DOB `80773:8098` · Status=Default `80773:8099` · Status=Error `80773:8104` · Status=Filled `80773:8109` · Status=User (code: answered) `80773:8114` · Status=Conv. closure (code: closure) `80773:8119`.  
**Code today:** `NusukChat.ChatDob` in nk-chat.js (built with: Question shell · Fld (Input Type=Select, floating label, calendar-04) on the platform date picker · DL CTA Primary SM).

## Props

| Prop | Notes |
|---|---|
| `status` | "default" \| "error" \| "filled" \| "answered" \| "closure" |
| `value` | (YYYY-MM-DD) |
| `error` |  |
| `onConfirm` | (iso, text) |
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
