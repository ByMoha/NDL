# ChatPassword  ·  *Proposed*

Conversation flow · New-password question with the three criteria; Error adds the criteria heading; Submitted confirms.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat Password — _Chat Password `80773:8059` · Status=Default `80773:8060` · Status=Filled `80773:8065` · Status=Error `80773:8070` · Status=Submitted `80773:8075` · Status=Conv. closure (code: closure) `80773:8080`.  
**Code today:** `NusukChat.ChatPassword` in nk-chat.js (built with: Question shell · PwBox (Input Type=Password + Strength Meter, DL Checkbox SM, DL Hint) · DL CTA Primary SM · security-password).

## Props

| Prop | Notes |
|---|---|
| `status` | "default" \| "filled" \| "error" \| "submitted" \| "closure" |
| `value` |  |
| `onConfirm` | (password) |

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
