# ChatPhoneOtp  ·  *Proposed*

Conversation flow · SMS code, as ChatEmailOtp; Figma draws its Failed line with the email icon.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat Phone OTP — _Chat Phone OTP `80773:8210` · Status=Default `80773:8211` · Status=Error `80773:8218` · Status=Filled `80773:8225` · Status=Failed `80773:8232` · Status=Submitted `80773:8239` · Status=Conv. closure (code: closure) `80773:8246`.  
**Code today:** `NusukChat.ChatPhoneOtp` in nk-chat.js (built with: Question shell · DL CTA Secondary XS «تعديل» · OTP boxes (62) · DL Hint · DL ResendTimer (Off / On) · DL CTA Primary SM · sms-code (Figma icon)).

## Props

| Prop | Notes |
|---|---|
| `status` | "default" \| "error" \| "filled" \| "failed" \| "submitted" \| "closure" |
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
