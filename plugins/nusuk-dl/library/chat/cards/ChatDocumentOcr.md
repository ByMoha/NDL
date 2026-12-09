# ChatDocumentOcr  ·  *Proposed*

Conversation flow · Passport photo for OCR: capture or attach, the preview, and the not-found line.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat Document OCR — _Chat Document OCR `80773:8466` · Status=Default `80773:8467` · Status=Error `80773:8473` · Status=Filled `80773:8480` · Status=Submitted (code: answered) `80773:8488` · Status=Failed `80773:8492` · Status=Conv. closure (code: closure) `80773:8498`.  
**Code today:** `NusukChat.ChatDocumentOcr` in nk-chat.js (built with: Question shell · SelCard ×2 (camera-02, image-02) · DL Hint error · preview + DL CTA Secondary SM «تعديل» / Primary SM).

## Props

| Prop | Notes |
|---|---|
| `status` | "default" \| "error" \| "filled" \| "answered" \| "failed" \| "closure" |
| `src` |  |
| `value` | optional (answer text) |
| `error` |  |
| `onPick` | (file) |
| `onConfirm` | (src) |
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
