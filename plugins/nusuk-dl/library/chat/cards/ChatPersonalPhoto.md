# ChatPersonalPhoto  ·  *Proposed*

Conversation flow · Personal photo upload with the same frame and states as ChatIdentity.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat Personal Photo — _Chat Personal Photo `80773:8509` · Status=Default `80773:8510` · Status=Submitted `80773:8518` · Status=Error `80773:8523` · Status=Conv. closure (code: no-account) `80773:8528` · Status=Faild (code: support) `80773:8534`.  
**Code today:** `NusukChat.ChatPersonalPhoto` in nk-chat.js (built with: Question shell · Scan Photo · Body 1 · DL Hint Warning · DL CTA Primary SM arrow-right-02 (opens the picker) · user-id-verification (Figma icon)).

## Props

| Prop | Notes |
|---|---|
| `status` | "default" \| "error" \| "submitted" \| "no-account" \| "support" |
| `error` |  |
| `onPick` | (url) |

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
