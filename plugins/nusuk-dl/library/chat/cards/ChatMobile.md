# ChatMobile  ·  *Proposed*

Conversation flow · Mobile question (country code and number) and the user's answer.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat Mobile Number — _Chat Mobile Number `80773:8082` · Status=Default `80773:8083` · Status=Error `80773:8088` · Status=User (code: answered) `80773:8093`.  
**Code today:** `NusukChat.ChatMobile` in nk-chat.js (built with: Question shell · DialPicker (country code 115) + Fld · DL CTA Primary SM · smart-phone-01 (Figma icon)).

## Props

| Prop | Notes |
|---|---|
| `status` | "default" \| "error" \| "answered" |
| `value` |  |
| `error` |  |
| `onConfirm` | (number) |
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
