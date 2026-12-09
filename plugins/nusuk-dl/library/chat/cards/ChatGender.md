# ChatGender  ·  *Proposed*

Conversation flow · Gender question on two Select Cards.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat Gender — _Chat Gender `80773:8248` · Status=Default `80773:8249` · Status=Filled `80773:8255` · Status=Submitted (code: answered) `80773:8261` · Status=Conv. closure (code: closure) `80773:8268`.  
**Code today:** `NusukChat.ChatGender` in nk-chat.js (built with: Question shell · SelCard ×2 (haji, hijab) · DL CTA Primary SM).

## Props

| Prop | Notes |
|---|---|
| `status` | "default" \| "filled" \| "answered" \| "closure" |
| `value` | ("ذكر" \| "أنثى") |
| `error` |  |
| `onConfirm` | (value) |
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
