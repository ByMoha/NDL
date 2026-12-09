# ChatNafath  ·  *Proposed*

Conversation flow · Nafath: citizen or resident, the ID, the request code with “open Nafath”, a failed request with resend, verified.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat Nafath — _Chat Nafath `80773:17498` · Status=Default `80773:17499` · Status=Citizen `80773:20638` · Status=Visitor `80773:17509` · Status=Nafath1 (code: id) `80773:17511` · Status=Filled (code: id-error) `80773:17516` · Status=Nafath2 (code: code) `80773:17521` · Status=Nafath faild (code: code-failed) `80773:17530` · Status=Submitted Nafath (code: verified) `80773:17539` · Status=Submitted email (code: verified-edit) `80773:17544` · Status=Conv. closure (code: closure) `80773:17549`.  
**Code today:** `NusukChat.ChatNafath` in nk-chat.js (built with: Question shell (type row with the Saudi flag) · NafathAnswer · SkipNafath (Ghost XS) · Fld · Nafath Number (Radius/MD, 18 / 12, Hero 48, --nkc-nafath / Surface/05 Smoke) · DL CTA Primary MD with the Nafath mark · DL CTA Primary SM).

## Props

| Prop | Notes |
|---|---|
| `status` | "default" \| "citizen" \| "visitor" \| "id" \| "id-error" \| "code" \| "code-failed" \| "verified" \| "verified-edit" \| "closure" |
| `id` |  |
| `code` |  |
| `error` |  |
| `onNafath` |  |
| `onSkip` |  |
| `onConfirm` | (id) |
| `onBack` |  |
| `onEditId` |  |
| `onOpenApp` |  |
| `onResend` |  |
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
