# ChatEmailOtp  ·  *Proposed*

Conversation flow · Email code: the address with edit, four boxes, the resend timer; failed and confirmed lines. Figma's Filled variant is the failure line.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat Email OTP — _Chat Email OTP `80773:8179` · Status=Default `80773:8180` · Status=Error `80773:8187` · Status=Filled (code: failed) `80773:8194` · Status=Submitted `80773:8201` · Status=Conv. closure (code: closure) `80773:8208`.  
**Code today:** `NusukChat.ChatEmailOtp` in nk-chat.js (built with: Question shell · DL CTA Secondary XS «تعديل» · OTP boxes (62) · DL Hint · DL ResendTimer (Off / On) · DL CTA Primary SM · mail-at-sign-02 (Figma icon)).

## Props

| Prop | Notes |
|---|---|
| `status` | "default" \| "error" \| "failed" \| "submitted" \| "closure" |
| `to` |  |
| `code` |  |
| `seconds` | (59) |
| `resendSeconds` |  |
| `length` | (4) |
| `error` |  |
| `onConfirm` | (code) |
| `onEditTo` |  |
| `onResend` |  |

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
