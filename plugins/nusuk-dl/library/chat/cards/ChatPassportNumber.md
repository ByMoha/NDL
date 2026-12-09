# ChatPassportNumber  ·  *Proposed*

Conversation flow · Passport number with the camera scan.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat Passport Number — _Chat Passport Number `80773:8320` · Status=Default `80773:8321` · Status=Error `80773:8326` · Status=Filled `80773:8331` · Status=Submitted (code: answered) `80773:8336` · Status=Conv. closure (code: closure) `80773:8343`.  
**Code today:** `NusukChat.ChatPassportNumber` in nk-chat.js (built with: Question shell · Fld (Input Type=Action) + DL CTA Secondary SM icon-only camera-02 · DL CTA Primary SM).

## Props

| Prop | Notes |
|---|---|
| `status` | "default" \| "error" \| "filled" \| "answered" \| "closure" |
| `value` |  |
| `error` |  |
| `onConfirm` | (number) |
| `onScan` |  |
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
