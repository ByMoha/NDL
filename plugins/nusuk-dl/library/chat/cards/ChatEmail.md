# ChatEmail  ·  *Proposed*

Conversation flow · Email question: the field, “لا أتذكر البريد الإلكتروني المسجل لدى نسك”, the confirmation and the user's “I don't remember” answer. Figma's duplicate email draws the no-account line.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat Email — _Chat Email `80773:8020` · Status=Default `80773:8021` · Status=Error `80773:8027` · Status=Filled `80773:8033` · Status=User - forget email (code: forgot) `80773:8039` · Status=Submitted `80773:8044` · Status=Conv. closure (code: closure) `80773:8051` · Status=duplicate email (code: duplicate) `80773:8053`.  
**Code today:** `NusukChat.ChatEmail` in nk-chat.js (built with: Question shell · Fld (Input) · DL CTA Ghost XS · DL CTA Primary SM · EditAnswer · mail-01 (Figma icon)).

## Props

| Prop | Notes |
|---|---|
| `status` | "default" \| "error" \| "filled" \| "forgot" \| "submitted" \| "closure" \| "duplicate" |
| `value` |  |
| `error` | (the backend message) |
| `onConfirm` | (email) |
| `onForgot` |  |
| `onEdit` |  |
| `closure` | and duplicate take the ChatGeneral props |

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
