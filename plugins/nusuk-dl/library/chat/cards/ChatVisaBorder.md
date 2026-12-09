# ChatVisaBorder  ·  *Proposed*

Conversation flow · Visa or border number: two cards, then «رقم %s».

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat Visa-Border — _Chat Visa-Border `80773:8345` · Status=Default `80773:8346` · Status=Error `80773:8353` · Status=Filled `80773:8360` · Status=Submitted (code: answered) `80773:8367` · Status=Conv. closure (code: closure) `80773:8374`.  
**Code today:** `NusukChat.ChatVisaBorder` in nk-chat.js (built with: Question shell · SelCard ×2 (audit-01, airplane-landing-02) · Fld · DL CTA Primary SM).

## Props

| Prop | Notes |
|---|---|
| `status` | "default" \| "error" \| "filled" \| "answered" \| "closure" |
| `kind` | ("visa" \| "border") |
| `value` |  |
| `lock` | optional (the other card disabled) |
| `error` |  |
| `onConfirm` | ({kind, number, text}) |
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
