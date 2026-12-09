# ChatIdentity  ·  *Proposed*

Conversation flow · Live face scan: start, retry after a failed scan, confirmed; no account and support lines.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat Identity — _Chat Identity `80773:8405` · Status=Default `80773:8406` · Status=Submitted `80773:8414` · Status=Error `80773:8419` · Status=Conv. closure (code: no-account) `80773:8424` · Status=Faild (code: support) `80773:8430`.  
**Code today:** `NusukChat.ChatIdentity` in nk-chat.js (built with: Question shell · Scan Photo (86 in 134) · Body 1 · DL Hint Warning · DL CTA Primary SM arrow-right-02 · user-id-verification (Figma icon)).

## Props

| Prop | Notes |
|---|---|
| `status` | "default" \| "error" \| "submitted" \| "no-account" \| "support" |
| `error` |  |
| `onDone` |  |
| `no` | -account and support take the ChatGeneral props |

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
