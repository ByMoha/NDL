# ChatTravelDocument  ·  *Proposed*

Conversation flow · Travel document in two steps (Figma: the second set named _Chat Visa-Border): the document and its number, then the visa or border number; failed, merged account and no account.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat Visa-Border (two steps) — _Chat Visa-Border (two steps) `80773:7896` · Status=1-Passport Empty (code: document) `80773:7897` · Status=1-Passport Error (code: document-chosen) `80773:7905` · Status=1-Passport Filled (code: document-filled) `80773:7913` · Status=2-Border Number Empty (code: number) `80773:7921` · Status=2-Border Number Error (code: number-error) `80773:7928` · Status=2-Border Number Filled (code: number-filled) `80773:7935` · Status=Faild (code: failed) `80773:7942` · Status=Submitted (code: answered) `80773:7949` · Status=Merged acocunt (code: verified) `80773:7956` · Status=No account (code: no-account) `80773:7961`.  
**Code today:** `NusukChat.ChatTravelDocument` in nk-chat.js (built with: Question shell · SelCard ×2 (passport-01, identity-card Figma icon; then audit-01, airplane-landing-02) · Fld + camera · description row with DL CTA Secondary XS icon-only arrow-left-02 · DL CTA Primary SM).

## Props

| Prop | Notes |
|---|---|
| `status` | "document" \| "number" \| "failed" \| "answered" \| "verified" \| "no-account" |
| `invalid` | optional (open with the error) |
| `variant` | optional (the Figma variant for data-figma: "document-chosen", "document-filled", "number-error", "number-filled") |
| `doc` | ("passport" \| "gcc") |
| `docNumber` |  |
| `kind` | ("visa" \| "border") |
| `value` |  |
| `lock` | optional  |
| `error` |  |
| `onConfirm` |  |
| `onBack` |  |
| `onScan` |  |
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
