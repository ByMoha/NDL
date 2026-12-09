# ChatGeneral  ·  *Proposed*

Conversation flow · The conversation's opening and closing lines: data update needed, updated (continue to the service), directional (edit or continue), support, no account. Every flow's Conv. closure is this set.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat General — _Chat General `80773:8432` · Status=Default `80773:8433` · Status=Updated `80773:8440` · Status=Directional `80773:8447` · Status=Support `80773:8453` · Status=create account (code: no-account) `80773:8460`.  
**Code today:** `NusukChat.ChatGeneral` in nk-chat.js (built with: Question shell (Body 20/18/20/18) · DL CTA Primary SM (tick-02, arrow-right-02 mirrored in Arabic, arrow-left-02) · DL CTA Ghost XS + edit-02 · pencil-edit-02 and checkmark-badge-02 Stroke (Figma icons), alert-02).

## Props

| Prop | Notes |
|---|---|
| `status` | "default" \| "updated" \| "directional" \| "support" \| "no-account" |
| `name` |  |
| `service` |  |
| `detail` |  |
| `fields` | string[] (support) |
| `editLabel` | optional  |
| `continueLabel` | optional  |
| `type` | optional  |
| `onContinue` |  |
| `onEdit` |  |
| `onSupport` |  |
| `onEditId` |  |
| `onCreate` |  |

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
