# ChatBankDetails  ·  *Proposed*

Conversation flow · Refund bank details: holder, IBAN with verify, then the bank.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat Bank Details — _Chat Bank Details `80773:8376` · Status=Default `80773:8377` · Status=Error `80773:8383` · Status=Filled `80773:8389` · Status=Submitted (code: answered) `80773:8396` · Status=Conv. closure (code: closure) `80773:8403`.  
**Code today:** `NusukChat.ChatBankDetails` in nk-chat.js (built with: Question shell · Fld ×2 (Input, Input Type=Action with DL CTA Secondary SM «تحقّق», Fate on error) · Fld Type=with logo (disabled) · DL CTA Primary SM).

## Props

| Prop | Notes |
|---|---|
| `status` | "default" \| "error" \| "filled" \| "answered" \| "closure" |
| `name` |  |
| `iban` |  |
| `bank` | optional  |
| `bankIcon` | optional  |
| `verified` | optional  |
| `error` | (holder name) |
| `ibanError` |  |
| `onConfirm` | ({name, iban, text}) |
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
