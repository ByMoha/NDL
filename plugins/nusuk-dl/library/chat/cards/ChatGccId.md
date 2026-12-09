# ChatGccId  ·  *Proposed*

Conversation flow · National ID question (Figma set _Chat GCC ID; its Filled and Error variants are swapped).

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat GCC ID — _Chat GCC ID `80773:8295` · Status=Default `80773:8296` · Status=Filled (code: error) `80773:8301` · Status=Error (code: filled) `80773:8306` · Status=Submitted (code: answered) `80773:8311` · Status=Conv. closure (code: closure) `80773:8318`.  
**Code today:** `NusukChat.ChatGccId` in nk-chat.js (built with: Question shell · Fld (Input, digits, LTR) · DL CTA Primary SM).

## Props

| Prop | Notes |
|---|---|
| `status` | "default" \| "error" \| "filled" \| "answered" \| "closure" |
| `value` |  |
| `error` |  |
| `onConfirm` | (id) |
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
