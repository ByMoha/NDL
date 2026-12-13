# Nusuk AI chat · component cards (Proposed lane)

Every chat card in one file; search `# <Name>`. One file per card in the GitHub repo (chat/cards/) and the developer package.

Contents: AddedNationalities · Badge · BookingTicket · BorderNumber · Bot · BotNote · ChatBankDetails · ChatDob · ChatDocumentOcr · ChatEmail · ChatEmailOtp · ChatGccId · ChatGender · ChatGeneral · ChatIdentity · ChatMobile · ChatNafath · ChatName · ChatNationality · ChatPassportNumber · ChatPassword · ChatPersonalPhoto · ChatPhoneOtp · ChatTravelDocument · ChatVisaBorder · Chips · Closure · Days · DaysAnswer · ErrorMsg · Fld · FlightTicketFull · FlightsSelection · GenderField · GeneralError · HotelCard · HotelChoose · IbanField · Liveness · Loading · LocationGuide · LogosGroup · Message · Mixed · MobileField · NafathAnswer · NationalitySearch · Otp · PassportAttach · PassportNumber · PassportPreview · PasswordField · Question · ScreenClosure · SearchChoose · SelCard · SingleChoose · Slots · SlotsAnswer · TabBar · Text · Voice

---

# AddedNationalities  ·  *Proposed*

Removable chips with flags (Button Secondary XS icon-left today).

**Status:** Proposed as a variant / prop of DL **Chip**.  
**Figma source:** 💬 Chat UI › Name + Nationalities — Label `80470:16139` · Chips `80470:16140`.  
**Code today:** `NusukChat.AddedNationalities` in nk-chat.js (built with: CTA Secondary XS Icon=Left (cancel-circle) · _Button Trail Leading · Flags Small).

## Props

| Prop | Notes |
|---|---|
| `items` | code[] |
| `onRemove` | (code) |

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

---

# Badge  ·  *Proposed*

Status mark at the top of a chat bubble: success rosette, failure triangle, alert hexagon; light and dark. Figma 25 Nov 2026.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › 💬 Chat UI › Badge — light-success `80840:63917` · light-failure `80840:63920` · light-alert `80840:63923` · dark-success `80840:63926` · dark-failure `80841:63960` · dark-alert `80841:63957`.  
**Code today:** `NusukChat.Badge` in nk-chat.js (built with: Alerts/Surface/Success · Error · Warning (light) and Solid Success · Error · Warning (dark); icons tick-02 24 · unavailable 20 · alert-02 38, Alerts/Icons/* or White. Sits first in the _Chat Container Body (start edge, above the question).).

## Props

| Prop | Notes |
|---|---|
| `status` | success \| failure \| alert |
| `color` | light \| dark |
| `label` | optional (spoken name). On Question: badge: "success" \| { status, color } |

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

---

# BookingTicket  ·  *Proposed*

Booking_Ticket (3 statuses: Umrah packages, flight, Rawdah). Train removed in Figma 6 Dec 2026.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › Booking_Ticket — Umrah Packages `80632:38115` · Flight Ticket `80632:38117` · Rawdah Permit `80632:38119` · Master `80632:38068`.  
**Code today:** `NusukChat.BookingTicket` in nk-chat.js (built with: Nusuk Bot 36 · DL Chips (pending/success/default) · NusukChat.LogosGroup (code) · CTA Primary SM icon-only arrow-left-02).

## Props

| Prop | Notes |
|---|---|
| `status` | "umrah"\|"flight"\|"rawdah" |
| `onOpen` | (Train removed in Figma 6 Dec 2026) |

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

---

# BorderNumber  ·  *Proposed*

Select Card without radio + dependent input.

**Status:** Proposed as a variant / prop of DL **SelectCard**.  
**Figma source:** 💬 Chat UI › AI Chat Messages › Style=Border Number — Variant `80607:18463` · رقم التأشيرة `80607:18655` · رقم الحدود `80607:18656` · Input `80607:18657`.  
**Code today:** `NusukChat.BorderNumber` in nk-chat.js (built with: DL Select Card (no radio) · audit-01 · airplane-landing-02 · input label “رقم %s”).

## Props

| Prop | Notes |
|---|---|
| `kind` | "border"\|"visa" |
| `onConfirm` |  |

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

---

# Bot  ·  *Proposed*

Bilal, the Nusuk companion (was Nusuk Bot; NusukChat.Bilal): Makkah, Madinah and Muslim (8-point star, new in 🧑‍🚀 Nusuk Companion), live eyes or one of 16 _Eyes expressions. DL source: 🧑‍🚀 Nusuk Companion (YGxfKOOJZt2WjLGE0AaAnZ); 💬 Chat UI keeps local copies.

**Status:** Proposed as a new DL component.  
**Figma source:** 🧑‍🚀 Nusuk Companion › Bilal (was Nusuk Bot) · _Eyes · _Eye (DL source); 💬 Chat UI keeps local copies named Nusuk Bot (Location=Makkah 80559:28820, Madina 80559:28823, _Eyes 80559:28826) — Type=Makkah (DL) `72465:50` · Type=Madina (DL) `72465:53` · Type=Muslim (DL) `72465:97` · _Eyes (DL, 16 expressions) `72465:56` · _Eye (DL, 15 shapes) `72492:65`.  
**Code today:** `NusukChat.Bot` in nk-chat.js (built with: Gold body = surface-longing → surface-shade-4 (gold) · green body #288A42 → #E0FAD1 (not DL tokens) · glow + 4px layer blur · ⚠ section "Beta – Do Not Use").

## Props

| Prop | Notes |
|---|---|
| `location` | "makkah"\|"madinah"\|"muslim" |
| `expression` | optional one of NusukChat.EXPR (neutral-left/front/right, smile-…, calm-front/right, unsure-…, thinking-right, look-up, look-up-right, look-down, expression10; static) |
| `size` | (24) |
| `motion` | "live" (default: follows pointer, idle glances + blinks) \| "prototype" \| "sequence" \| "static" |
| `frame` | (static) |
| `mirror` |  |
| `label` |  |
| `eyes` | false (the 12×14 mark in a user question row, 17 Nov) |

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

---

# BotNote  ·  *Proposed*

Bilal message (Bilal Messages; NusukChat.BilalNote): insight (bot 24, Ivory bubble, Light Body 2) or pill (bot 16, Ivory bubble, Notes 2). Gradient text and pill tint removed in Figma 6 Dec 2026.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › Bilal Messages (was Nusuk Bot Messages; DL: 🧑‍🚀 Nusuk Companion 72526:538) — DL · Makkah insight `72526:539` · DL · Madina insight `72526:543` · DL · Makkah pill `72526:547` · DL · Madina pill `72526:551` · Default (Makkah insight) `80559:28807` · Variant3 (Madinah insight) `80559:28810` · Variant2 (Makkah pill) `80559:28813` · Variant4 (Madinah pill) `80559:28816`.  
**Code today:** `NusukChat.BotNote` in nk-chat.js (built with: Ivory bubble (Surface/02 Ivory), Light/Body/Two or Regular/Notes/Two in Text/Heading · was: Light/Body/Two gradient text (black → text-link | alerts-text-success → #666) · Regular/Notes/One · pill tint shade-5 gold / #E4FBEA green).

## Props

| Prop | Notes |
|---|---|
| `location` | (makkah \| madinah \| muslim) |
| `variant` | "insight"\|"pill" |
| `text` |  |
| `motion` |  |
| `expression` | optional  |
| `bot` | optional false (drops the bot when a Nusuk message follows) |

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

---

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

---

# ChatDob  ·  *Proposed*

Conversation flow · Date of birth question; the platform date picker fills a Select field.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat DOB — _Chat DOB `80773:8098` · Status=Default `80773:8099` · Status=Error `80773:8104` · Status=Filled `80773:8109` · Status=User (code: answered) `80773:8114` · Status=Conv. closure (code: closure) `80773:8119`.  
**Code today:** `NusukChat.ChatDob` in nk-chat.js (built with: Question shell · Fld (Input Type=Select, floating label, calendar-04) on the platform date picker · DL CTA Primary SM).

## Props

| Prop | Notes |
|---|---|
| `status` | "default" \| "error" \| "filled" \| "answered" \| "closure" |
| `value` | (YYYY-MM-DD) |
| `error` |  |
| `onConfirm` | (iso, text) |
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

---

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

---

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

---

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

---

# ChatGccId  ·  *Proposed*

Conversation flow · National ID question (Figma set _Chat GCC ID; its Filled and Error variants are swapped).

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat GCC ID — _Chat GCC ID `80773:8295` · Status=Default `80773:8296` · Status=Filled (code: error) `80773:8301` · Status=Error (code: filled) `80773:8306` · Status=Submitted (code: answered) `80773:8311` · Status=Conv. closure (code: closure) `80773:8318`.  
**Code today:** `NusukChat.ChatGccId` in nk-chat.js (built with: Question shell · Fld (Input, digits, LTR) · DL CTA Primary SM).

## Props

| Prop | Notes |
|---|---|
| `status` | "default" \| "error" \| "filled" \| "answered" \| "closure" |
| `value` |  |
| `error` |  |
| `onConfirm` | (id) |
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

---

# ChatGender  ·  *Proposed*

Conversation flow · Gender question on two Select Cards.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat Gender — _Chat Gender `80773:8248` · Status=Default `80773:8249` · Status=Filled `80773:8255` · Status=Submitted (code: answered) `80773:8261` · Status=Conv. closure (code: closure) `80773:8268`.  
**Code today:** `NusukChat.ChatGender` in nk-chat.js (built with: Question shell · SelCard ×2 (haji, hijab) · DL CTA Primary SM).

## Props

| Prop | Notes |
|---|---|
| `status` | "default" \| "filled" \| "answered" \| "closure" |
| `value` | ("ذكر" \| "أنثى") |
| `error` |  |
| `onConfirm` | (value) |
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

---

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

---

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

---

# ChatMobile  ·  *Proposed*

Conversation flow · Mobile question (country code and number) and the user's answer.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat Mobile Number — _Chat Mobile Number `80773:8082` · Status=Default `80773:8083` · Status=Error `80773:8088` · Status=User (code: answered) `80773:8093`.  
**Code today:** `NusukChat.ChatMobile` in nk-chat.js (built with: Question shell · DialPicker (country code 115) + Fld · DL CTA Primary SM · smart-phone-01 (Figma icon)).

## Props

| Prop | Notes |
|---|---|
| `status` | "default" \| "error" \| "answered" |
| `value` |  |
| `error` |  |
| `onConfirm` | (number) |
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

---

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

---

# ChatName  ·  *Proposed*

Conversation flow · Full-name question.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat Name — _Chat Name `80773:8270` · Status=Default `80773:8271` · Status=Error `80773:8276` · Status=Filled `80773:8281` · Status=Submitted (code: answered) `80773:8286` · Status=Conv. closure (code: closure) `80773:8293`.  
**Code today:** `NusukChat.ChatName` in nk-chat.js (built with: Question shell · Fld (Input) · DL CTA Primary SM).

## Props

| Prop | Notes |
|---|---|
| `status` | "default" \| "error" \| "filled" \| "answered" \| "closure" |
| `value` |  |
| `error` |  |
| `onConfirm` | (name) |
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

---

# ChatNationality  ·  *Proposed*

Conversation flow · Nationality: the pill opens the search; the chosen country shows its flag with remove. Figma's Add More and Two Added are hidden variants, not coded.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat Nationality — _Chat Nationality `80773:8121` · Status=Default `80773:8122` · Status=Single (code: filled) `80773:8130` · Status=Submitted (code: answered) `80773:8166`.  
**Code today:** `NusukChat.ChatNationality` in nk-chat.js (built with: Question shell · 44 pill (Buttons/Surface/Reject = Surface/02 Ivory, radius full) with earth (Figma icon), DL Country Flags 24 × 18, search-01, cancel-01 · search list · DL CTA Primary SM).

## Props

| Prop | Notes |
|---|---|
| `status` | "default" \| "filled" \| "answered" |
| `value` | (a FLAGS code, e.g. "ma") |
| `error` |  |
| `onConfirm` | (code, name) |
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

---

# ChatPassportNumber  ·  *Proposed*

Conversation flow · Passport number with the camera scan.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat Passport Number — _Chat Passport Number `80773:8320` · Status=Default `80773:8321` · Status=Error `80773:8326` · Status=Filled `80773:8331` · Status=Submitted (code: answered) `80773:8336` · Status=Conv. closure (code: closure) `80773:8343`.  
**Code today:** `NusukChat.ChatPassportNumber` in nk-chat.js (built with: Question shell · Fld (Input Type=Action) + DL CTA Secondary SM icon-only camera-02 · DL CTA Primary SM).

## Props

| Prop | Notes |
|---|---|
| `status` | "default" \| "error" \| "filled" \| "answered" \| "closure" |
| `value` |  |
| `error` |  |
| `onConfirm` | (number) |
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

---

# ChatPassword  ·  *Proposed*

Conversation flow · New-password question with the three criteria; Error adds the criteria heading; Submitted confirms.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat Password — _Chat Password `80773:8059` · Status=Default `80773:8060` · Status=Filled `80773:8065` · Status=Error `80773:8070` · Status=Submitted `80773:8075` · Status=Conv. closure (code: closure) `80773:8080`.  
**Code today:** `NusukChat.ChatPassword` in nk-chat.js (built with: Question shell · PwBox (Input Type=Password + Strength Meter, DL Checkbox SM, DL Hint) · DL CTA Primary SM · security-password).

## Props

| Prop | Notes |
|---|---|
| `status` | "default" \| "filled" \| "error" \| "submitted" \| "closure" |
| `value` |  |
| `onConfirm` | (password) |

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

---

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

---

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

---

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

---

# ChatVisaBorder  ·  *Proposed*

Conversation flow · Visa or border number: two cards, then «رقم %s».

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat Visa-Border — _Chat Visa-Border `80773:8345` · Status=Default `80773:8346` · Status=Error `80773:8353` · Status=Filled `80773:8360` · Status=Submitted (code: answered) `80773:8367` · Status=Conv. closure (code: closure) `80773:8374`.  
**Code today:** `NusukChat.ChatVisaBorder` in nk-chat.js (built with: Question shell · SelCard ×2 (audit-01, airplane-landing-02) · Fld · DL CTA Primary SM).

## Props

| Prop | Notes |
|---|---|
| `status` | "default" \| "error" \| "filled" \| "answered" \| "closure" |
| `kind` | ("visa" \| "border") |
| `value` |  |
| `lock` | optional (the other card disabled) |
| `error` |  |
| `onConfirm` | ({kind, number, text}) |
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

---

# Chips  ·  *Proposed*

Follow-up actions: a wrapping row of DL CTA Primary SM with a trailing arrow (Figma 23 Nov 2026; was Chip White LR).

**Status:** Proposed as a variant / prop of DL **Button**.  
**Figma source:** 💬 Chat UI › AI Chat Messages › Style=Default — User=Nusuk `80392:4581`.  
**Code today:** `NusukChat.Chips` in nk-chat.js (built with: Content No BG (transparent, help-circle on, footer timestamp only) · DL CTA Kind=Primary, Size=SM, Icon=Right, arrow-right-02 mirrored in RTL · Tags row: wrap, 8 × 8, from the start edge, 12 below).

## Props

| Prop | Notes |
|---|---|
| `items` | string[] |
| `onPick` | (text, i) |
| `question` | optional  |
| `kind` | optional (primary \| secondary; default primary) |
| `size` | optional (sm; ErrorMsg uses xs) |
| `iconName` | optional (default arrow-right-02) |
| `chip` | optional (true = legacy White LR chip, not in Figma since 23 Nov 2026) |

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

---

# Closure  ·  *Proposed*

Closing message: the answer, a “was this helpful?” card with لا / نعم, then follow-ups outside the bubble. Figma 26 Nov 2026 (Style=Clouser).

**Status:** Proposed as a variant / prop of DL **ChatMessage**.  
**Figma source:** 💬 Chat UI › AI Chat Messages › Style=Clouser — User=Nusuk, Style=Clouser `80835:63106` · _Chat Container › Clouser `80453:2664`.  
**Code today:** `NusukChat.Closure` in nk-chat.js (built with: _Chat Container Master Type=Nusuk/Mixed with the Clouser block: Surface/02 Ivory, Radius/MD, Space/NR top/bottom and gap; Regular/Body/Two in Text/Content, centred; DL CTA Primary SM Icon=Left thumbs-down / thumbs-up, gap Space/XS; outside the bubble Regular/Body/One lead and Primary SM follow-ups, wrap 8 × 8; Content No BG padding-top and gap Space/NR).

## Props

| Prop | Notes |
|---|---|
| `type` |  |
| `typeIcon` | optional  |
| `title` |  |
| `desc` | optional  |
| `feedbackLabel` | optional  |
| `onFeedback` | (helpful: boolean) |
| `thanks` | optional  |
| `lead` | optional (false hides it) |
| `items` | string[] |
| `onPick` | (text, i) |
| `kind` | optional  |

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

---

# Days  ·  *Proposed*

Question card + DL DayPicker month grid.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › AI Chat Messages › Style=Days — User=Nusuk `80587:9465`.  
**Code today:** `NusukChat.Days` in nk-chat.js (built with: DL Day Picker (state × availability) · Months_Interaction · DL Button).

## Props

| Prop | Notes |
|---|---|
| `monthLabel` |  |
| `year` |  |
| `today` |  |
| `selected` |  |
| `moons` | [] |
| `onConfirm` | (day) |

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

---

# DaysAnswer  ·  *Proposed*

Date answer.

**Status:** Proposed as a variant / prop of DL **ChatMessage**.  
**Figma source:** 💬 Chat UI › AI Chat Messages › Style=Days — User=User `80601:3360`.  
**Code today:** `NusukChat.DaysAnswer` in nk-chat.js (built with: Light/Display/Two).

## Props

| Prop | Notes |
|---|---|
| `date` |  |
| `question` | optional  |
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

---

# ErrorMsg  ·  *Proposed*

Error message = DL Alert (error) + a row of recovery actions as DL CTA Primary XS (Figma 23 Nov 2026).

**Status:** Proposed as a variant / prop of DL **ChatMessage**.  
**Figma source:** 💬 Chat UI › AI Chat Messages › Style=Error — User=Nusuk `80392:4595`.  
**Code today:** `NusukChat.ErrorMsg` in nk-chat.js (built with: Content No BG · DL Alerts Type=Error (alert-02), full width · 18 · DL CTA Kind=Primary, Size=XS, Icon=Right, arrow-right-02 mirrored in RTL · Tags row: wrap, 8 × 8, 12 below).

## Props

| Prop | Notes |
|---|---|
| `text` |  |
| `items` | (recovery actions; default أعد المحاولة) |
| `onPick` |  |
| `kind` | optional  |
| `size` | optional (default xs) |
| `chip` | optional (legacy) |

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

---

# Fld  ·  *Proposed*

Trailing slot (icon button / action button / logo) and floating label.

**Status:** Proposed as a variant / prop of DL **TextField**.  
**Figma source:** ⌨️ Inputs › Input (Type Input, Action · Status Default, Error, Disabled · Filled Off, On) — Input `68394:7766` · Type=Input, Status=Default `68394:7797` · Type=Action, Status=Default `68394:7857`.  
**Code today:** `NusukChat.Fld` in nk-chat.js (built with: DL classes nk-field / nk-field-box + DL Hint).

## Props

| Prop | Notes |
|---|---|
| `label` |  |
| `placeholder` |  |
| `value` |  |
| `onChange` |  |
| `state` |  |
| `hint` |  |
| `lead` |  |
| `trail` |  |
| `floating` |  |
| `type` |  |
| `inputMode` |  |
| `dir` |  |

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

---

# FlightTicketFull  ·  *Proposed*

Version=Full: countries, flags, duration arc, tags, ribbon, airline group, seats, per-traveller price.

**Status:** Proposed as a variant / prop of DL **FlightTicket**.  
**Figma source:** 🏖️ Travel › Flight Ticket › Version=Full (Selected Off, On, Skeleton) — Flight Ticket `70393:18670` · Selected=Off, Version=Full `70393:18671` · Selected=On, Version=Full `70393:18673` · Selected=Skeleton, Version=Full `70393:18675` · _Master_Flight Ticket `70393:18605`.  
**Code today:** `NusukChat.FlightTicketFull` in nk-chat.js (built with: DL FlightTicket is the compact version; this is the Full version, as the chat file uses it).

## Props

| Prop | Notes |
|---|---|
| `flight` |  |
| `selected` |  |
| `urgency` |  |
| `onSelect` |  |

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

---

# FlightsSelection  ·  *Proposed*

Filters + Flight Ticket (Full) list + show all.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › AI Chat Messages › Style=Flights Selection — Variant `80652:10299`.  
**Code today:** `NusukChat.FlightsSelection` in nk-chat.js (built with: Flight Ticket (Version=Full) × 3 · Ribbon · CTA Ghost MD (arrow-expand-02) · Primary MD).

## Props

| Prop | Notes |
|---|---|
| `title` |  |
| `filters` | [] |
| `flights` | [] |
| `urgency` |  |
| `onConfirm` | (flight) |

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

---

# GenderField  ·  *Proposed*

Select Card with custom icon (hijab / haji).

**Status:** Proposed as a variant / prop of DL **SelectCard**.  
**Figma source:** 💬 Chat UI › AI Chat Messages › Style=Gender — Variant `80607:17682` · أنثى `80607:18050` · ذكر `80607:18051`.  
**Code today:** `NusukChat.GenderField` in nk-chat.js (built with: DL Select Card (Active / Selected) · hijab, haji).

## Props

| Prop | Notes |
|---|---|
| `value` |  |
| `onConfirm` | (value) |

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

---

# GeneralError  ·  *Proposed*

A question that stops the flow: the 72 error mark, the message (Body 1) and one Primary CTA (Figma Style=General Error, 19 Nov 2026).

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › AI Chat Messages › Style=General Error — User=Nusuk `80759:6908`.  
**Code today:** `NusukChat.GeneralError` in nk-chat.js (built with: Question card (Nusuk/BG) · error mark: Alerts/Surface/Error circle 72 with alert-01 38 in Alerts/Icons/Error · Body 1 · DL Button Primary MD (Icon Left)).

## Props

| Prop | Notes |
|---|---|
| `text` | (\n for a line break) |
| `type` | optional  |
| `typeIcon` | optional  |
| `cta` | optional (label) |
| `ctaEl` | optional  |
| `onConfirm` |  |
| `onBack` | optional  |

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

---

# HotelCard  ·  *Proposed*

“Hotel Offer”: no DL equivalent (MediaCard has no specs row or nights).

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › Hotel Offer — In variant `80625:21403`.  
**Code today:** `NusukChat.HotelCard` in nk-chat.js (built with: Media Cards/Image=01 · Like Icon · star · Hajj Service · door-02 · bed-double · man-woman · fire-03 · riyal).

## Props

| Prop | Notes |
|---|---|
| `hotel` |  |
| `selected` |  |
| `urgency` |  |
| `onSelect` |  |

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

---

# HotelChoose  ·  *Proposed*

Filters + Hotel Offer rail + CTA.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › AI Chat Messages › Style=Hotel Choose — Variant `80625:21403`.  
**Code today:** `NusukChat.HotelChoose` in nk-chat.js (built with: Nusuk/Transparent · Input Select × 3 (Filled) · Hotel Offer cards on scroll-snap rail · DL Chips gold/white/error · footer actions).

## Props

| Prop | Notes |
|---|---|
| `title` |  |
| `filters` | [] |
| `hotels` | [] |
| `urgency` | (bool) |
| `onEditFilter` |  |
| `onConfirm` | (hotel) |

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

---

# IbanField  ·  *Proposed*

TextField Action (verify) + Filled-Disabled bank row with logo.

**Status:** Proposed as a variant / prop of DL **TextField**.  
**Figma source:** 💬 Chat UI › AI Chat Messages › Style=IBAN — Variant `80607:18703` · Name `80607:19076` · IBAN (Action) `80607:19077` · Bank (Disabled) `80607:19078`.  
**Code today:** `NusukChat.IbanField` in nk-chat.js (built with: Input Filled · Input Action + Secondary SM “تحقّق” · Input Filled Disabled + rajhi).

## Props

| Prop | Notes |
|---|---|
| `name` |  |
| `iban` |  |
| `verified` |  |
| `onConfirm` |  |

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

---

# Liveness  ·  *Proposed*

Scan Photo + copy + DL Hint warning + CTA.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › AI Chat Messages › Style=FaceScan — Variant `80607:20622` · Scan Photo/Status=00 `80607:20843` · Hint Warning `80607:20846`.  
**Code today:** `NusukChat.Liveness` in nk-chat.js (built with: Scan Photo · Body 1 · DL Hint Warning · DL Button Primary MD + identification).

## Props

| Prop | Notes |
|---|---|
| `status` | "idle"\|"scanning"\|"done" |
| `onDone` |  |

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

---

# Loading  ·  *Proposed*

Typing / loading state.

**Status:** Proposed as a variant / prop of DL **ChatMessage**.  
**Figma source:** 💬 Chat UI › _Chat Container Master › Status=Loading — Type=Nusuk `80451:18763` · Type=User `80501:2248` · AI Chat Messages › User=Nusuk, Style=Loading `80835:33952` · AI Chat Messages › User=User, Style=Loading `80392:4524`.  
**Code today:** `NusukChat.Loading` in nk-chat.js (built with: DL Loading Text (Status 00–03): three icons-black dots 3.66, one grows to 5.85 from the start edge, 150 ms a step, ease-out).

## Props

| Prop | Notes |
|---|---|
| `from` |  |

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

---

# LocationGuide  ·  *Proposed*

Photo + steps + open-maps select cards.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › AI Chat Messages › Style=Location Guide — Variant `80622:21047`.  
**Code today:** `NusukChat.LocationGuide` in nk-chat.js (built with: Nusuk/BG container · image radius-md · Notes 1 steps · DL Select Card × 2 (maps, google maps)).

## Props

| Prop | Notes |
|---|---|
| `title` |  |
| `image` |  |
| `steps` |  |
| `query` |  |
| `onNusukMaps` |  |
| `onGoogleMaps` |  |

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

---

# LogosGroup  ·  *Proposed*

Logos Group + Logo Icons + City Logo badge as code.

**Status:** Proposed as a new DL component.  
**Figma source:** 🃏 Cards › Logos Group · Logo Icons (7 entities) · City Logo (Madinah, Mekkah) — Logos Group `70306:7320` · Logo Icons `70306:7326` · City Logo `70306:7355`.  
**Code today:** `NusukChat.LogosGroup` in nk-chat.js (built with: Gradient circles from the Figma fills · inline SVG marks · 4x PNG for raster brand marks).

## Props

| Prop | Notes |
|---|---|
| `items` | [{ entity, city? }] |
| `size` | (32 \| 28 \| 48) |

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

---

# Message  ·  *Proposed*

Adds Nusuk/User × BG/Transparent, question echo, footer actions and the Nusuk Bot avatar.

**Status:** Proposed as a variant / prop of DL **ChatMessage**.  
**Figma source:** 💬 Chat UI › _Chat Container Master — Status=Chat, Type=Nusuk/BG `80451:18764` · Status=Chat, Type=Nusuk/Transprent `80578:5431` · Status=Chat, Type=Nusuk/Mixed `80835:28996` · Status=Chat, Type=User/BG `80451:18765` · Status=Chat, Type=User/Transprent `80578:5289` · Status=Chat, Type=User/Mixed `80835:29699` · AI Chat Messages › Style=Solid Background `80835:33283 / 80835:33476` · AI Chat Messages › Style=Transprent `80835:32812 / 80835:32356`.  
**Code today:** `NusukChat.Message` in nk-chat.js (built with: tokens: surface-01-white, radius-md, radius-xs (tail), glass-full, space-md/nr/lr/sm · DL Avatar (XS, Ink)).

## Props

| Prop | Notes |
|---|---|
| `from` | "nusuk"\|"user" |
| `bg` | boolean |
| `below` | optional node (Mixed: content outside the bubble; Nusuk puts time + actions between bubble and below, user puts the time last) |
| `question` | optional string (user: the answered question as the header row with the 12×14 mark; Nusuk: the question as the bubble's first line) |
| `actions` | optional boolean |
| `time` | optional string |
| `footer` | optional false |
| `bot` | optional false (hide the bot when the next message is also Nusuk; 24 column kept). Nusuk: bot at the top, tail top-start, time at the start and actions at the end; user: avatar at the bottom, tail bottom-end, time at the end |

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

---

# Mixed  ·  *Proposed*

Question card in the bubble with follow-up DL Buttons outside it (Nusuk), or an answer card with content outside it (user). Figma 25 Nov 2026.

**Status:** Proposed as a variant / prop of DL **ChatMessage**.  
**Figma source:** 💬 Chat UI › AI Chat Messages › Style=Mixed — User=Nusuk `80835:33795` · User=User `80835:31779`.  
**Code today:** `NusukChat.Mixed` in nk-chat.js (built with: _Chat Container Master Type=Nusuk/Mixed · User/Mixed · DL CTA Kind=Primary, Size=SM, Icon=No Icon · Actions row: wrap, 8 × 8, from the start edge).

## Props

| Prop | Notes |
|---|---|
| `from` |  |
| `type` |  |
| `typeIcon` | optional  |
| `title` |  |
| `desc` | optional  |
| `items` | string[] (Nusuk follow-ups) |
| `onPick` | (text, i) |
| `kind` | optional  |
| `size` | optional  |
| `below` | optional (user) |
| `question` | optional (user) |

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

---

# MobileField  ·  *Proposed*

Mobile: country code 115 + number (TextField Mobile).

**Status:** Proposed as a variant / prop of DL **TextField**.  
**Figma source:** 💬 Chat UI › AI Chat Messages › Style=Mobile — Variant `80607:17062` · Input/Type=Mobile `80607:17346`.  
**Code today:** `NusukChat.MobileField` in nk-chat.js (built with: country code select 115 + input 357 · DL Flag · arrow-down-01).

## Props

| Prop | Notes |
|---|---|
| `onConfirm` | ("+966 05…") |
| `onBack` |  |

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

---

# NafathAnswer  ·  *Proposed*

Nafath sign-in answer pill with the Nafath logo.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › Answers / Property 1=Nafath — Instance on canvas `80473:2474` · Component `80473:2443`.  
**Code today:** `NusukChat.NafathAnswer` in nk-chat.js (built with: buttons/surface/reject (ivory) pill 48 · Regular/Body/Two · Nafath logo (exact SVG)).

## Props

| Prop | Notes |
|---|---|
| `label` |  |
| `onClick` |  |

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

---

# NationalitySearch  ·  *Proposed*

Search with flag result list (TextField Search + DropdownItem flag).

**Status:** Proposed as a variant / prop of DL **TextField**.  
**Figma source:** 💬 Chat UI › Answers / Property 1=Nationality Search — Instance `80473:2515` · Component `80473:2457`.  
**Code today:** `NusukChat.NationalitySearch` in nk-chat.js (built with: ivory pill 48 · DL Icon global / search-01 · flag list).

## Props

| Prop | Notes |
|---|---|
| `placeholder` |  |
| `exclude` | [] |
| `onPick` | (code) |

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

---

# Otp  ·  *Proposed*

TextField OTP + ResendTimer inside the Question card.

**Status:** Proposed as a variant / prop of DL **TextField**.  
**Figma source:** 💬 Chat UI › AI Chat Messages › User=Nusuk, Style=Confirmation (OTP · email) — Variant `80607:11146`.  
**Code today:** `NusukChat.Otp` in nk-chat.js (built with: Question card · _Button Trail “تعديل” · OTP fields 62h radius-s · time-04 timer · DL Button Primary).

## Props

| Prop | Notes |
|---|---|
| `email` |  |
| `length` | (4) |
| `seconds` | (59) |
| `onConfirm` | (code) |
| `onEditEmail` |  |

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

---

# PassportAttach  ·  *Proposed*

Select Card without radio as the answer (no CTA).

**Status:** Proposed as a variant / prop of DL **SelectCard**.  
**Figma source:** 💬 Chat UI › AI Chat Messages › Style=Passport Attach — Variant `80607:19234` · إرفاق الصورة `80607:19465` · التقاط صورة `80607:19466`.  
**Code today:** `NusukChat.PassportAttach` in nk-chat.js (built with: DL Select Card × 2 · image-02 · camera-02 · no CTA).

## Props

| Prop | Notes |
|---|---|
| `onPick` | (mode, url) |
| `realPicker` |  |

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

---

# PassportNumber  ·  *Proposed*

TextField Input with a trailing camera action.

**Status:** Proposed as a variant / prop of DL **TextField**.  
**Figma source:** 💬 Chat UI › AI Chat Messages › Style=Passport (renamed from Pasport on 14 November 2026) — Variant `80607:18228` · Input `80607:18418`.  
**Code today:** `NusukChat.PassportNumber` in nk-chat.js (built with: nk-field-box · camera-02 trailing).

## Props

| Prop | Notes |
|---|---|
| `onConfirm` | (number) |
| `onScan` |  |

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

---

# PassportPreview  ·  *Proposed*

Document preview + Secondary SM / Primary SM.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › AI Chat Messages › Style=Passport Preview — Variant `80607:19494` · Image `80607:19720`.  
**Code today:** `NusukChat.PassportPreview` in nk-chat.js (built with: image radius-xs · DL Button Secondary SM + Primary SM (tick-02)).

## Props

| Prop | Notes |
|---|---|
| `src` |  |
| `onEdit` |  |
| `onConfirm` |  |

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

---

# PasswordField  ·  *Proposed*

Password field (62), then its Strength Meter: the criteria as DL Checkbox SM, 8 apart, and the view toggle (F24).

**Status:** Proposed as a variant / prop of DL **TextField**.  
**Figma source:** 💬 Chat UI › AI Chat Messages › Style=Password — Variant `80607:16432` · Input/Type=Password `80607:16851`.  
**Code today:** `NusukChat.PasswordField` in nk-chat.js (built with: nk-field-box (62h) · view (Figma icon) · 5 criteria as DL Checkbox SM below the field · DL Button Primary MD).

## Props

| Prop | Notes |
|---|---|
| `onConfirm` | (password) |
| `onBack` |  |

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

---

# Question  ·  *Proposed*

Chat question card: type row, title, description, back, content slot, one Primary CTA.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › _Chat Container — _Chat Container `80453:2664`.  
**Code today:** `NusukChat.Question` in nk-chat.js (built with: DL Button (Primary, MD, icon right tick-02) · _Button Trail (back) · DL TextField in slot).

## Props

| Prop | Notes |
|---|---|
| `type` |  |
| `typeIcon` |  |
| `title` |  |
| `desc` | optional  |
| `onBack` | optional  |
| `children` | (Content slot) |
| `cta` |  |
| `ctaState` |  |
| `onConfirm` |  |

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

---

# ScreenClosure  ·  *Proposed*

Companion visit notes (Screen closure): gradient header with the bot, a white notes card with 44 image icons, and the Ask Nusuk card (Proposed in Figma). Figma 6 Dec 2026.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › Screen closure (Companion visit notes) — Screen closure `80852:64821` · Screen closure icons `80852:64844`.  
**Code today:** `NusukChat.ScreenClosure` in nk-chat.js (built with: Header: _NoticeBar Master, gradient Surface/shade 2 → Surface/Screen BK, radius 18/18/0/0, padding 18/18/48/18, bot 38, Regular/Notes/One Alerts/Text/Reject + Regular/Body/Two · Notes: Surface/01 White, radius 18, padding 26/18/32/18, gap 18, items gap 12, Regular/Body/Two Text/Content, 1px Ivory divider · Ask Nusuk (Proposed): Body 1, Notes 1 Text/Note, DL CTA Secondary XS ×3, DL CTA Secondary MD Icon=Left customer-support).

## Props

| Prop | Notes |
|---|---|
| `content` | optional {lead, title, items: [{icon: permit\|clock\|calendar\|person, text}]} |
| `ask` | optional false \| {title, sub, questions[], help} |
| `onAsk` | (text, i) |
| `onHelp` |  |
| `location` |  |
| `motion` |  |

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

---

# SearchChoose  ·  *Proposed*

Single Choose with a search pill and flag or plain options: Search Country and Search City presets. Figma 6 Dec 2026.

**Status:** Proposed as a variant / prop of DL **OptionCard**.  
**Figma source:** 💬 Chat UI › Search Country / Search City (Single Choose with search) — Search Country `80867:23484` · Search City `80867:23982`.  
**Code today:** `NusukChat.SearchChoose` in nk-chat.js (built with: Search pill: Buttons/Surface/Reject, radius full, 44 high, padding 0/20, Regular/Body/Two + search-01 20 · DL Country Flags 24×18 · DL CTA XS tick-02: Primary when chosen, Secondary otherwise · DL Button Primary MD).

## Props

| Prop | Notes |
|---|---|
| `kind` | "country"\|"city" |
| `any` | SingleChoose prop (options, selected, search, onConfirm) |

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

---

# SelCard  ·  *Proposed*

Figma icon via FigIcon; one label renders as the 16 description line.

**Status:** Proposed as a variant / prop of DL **SelectCard**.  
**Figma source:** 📻 Switches, Checkbox, and Radio › Select Card (Active, Selected, Disabled) — Select Card `70416:652` · Status=Active `70416:655` · Status=Selected `70416:657`.  
**Code today:** `NusukChat.SelCard` in nk-chat.js (built with: DL class nk-selcard (3.10: .cnt .ttl .dsc)).

## Props

| Prop | Notes |
|---|---|
| `icon` |  |
| `title` |  |
| `desc` |  |
| `selected` |  |
| `disabled` |  |
| `onClick` |  |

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

---

# SingleChoose  ·  *Proposed*

Option Cards (Icon with Action) as one radio group: Ivory cards with a Primary XS tick-02; the chosen card takes Alerts/Surface/Success (Figma 6 Dec 2026). Optional search pill.

**Status:** Proposed as a variant / prop of DL **OptionCard**.  
**Figma source:** 💬 Chat UI › AI Chat Messages › Style=Single Choose — Variant `80626:36740`.  
**Code today:** `NusukChat.SingleChoose` in nk-chat.js (built with: Question card · DL Option Cards (Icon with Action), Surface/02 Ivory · Alerts/Surface/Success when chosen · DL CTA Primary XS icon-only tick-02 · DL Button Primary MD).

## Props

| Prop | Notes |
|---|---|
| `type` |  |
| `typeIcon` |  |
| `title` |  |
| `options` | [{icon \| flag, title}] |
| `selected` |  |
| `search` | optional (placeholder; adds the filter pill) |
| `onConfirm` | (option, i) |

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

---

# Slots  ·  *Proposed*

Question card + DL PrayCard + DL TimeSlot groups.

**Status:** Proposed as a new DL component.  
**Figma source:** 💬 Chat UI › AI Chat Messages › Style=Slots — User=Nusuk `80593:6839`.  
**Code today:** `NusukChat.Slots` in nk-chat.js (built with: DL Pray Card · DL Time slot card · muslim icon).

## Props

| Prop | Notes |
|---|---|
| `prayer` |  |
| `slot` |  |
| `onConfirm` | (time) |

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

---

# SlotsAnswer  ·  *Proposed*

Date + time answer.

**Status:** Proposed as a variant / prop of DL **ChatMessage**.  
**Figma source:** 💬 Chat UI › AI Chat Messages › Style=Slots — User=User `80601:5538`.  
**Code today:** `NusukChat.SlotsAnswer` in nk-chat.js (built with: Light/Display/One for time).

## Props

| Prop | Notes |
|---|---|
| `date` |  |
| `time` |  |
| `question` | optional  |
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

---

# TabBar  ·  *Proposed*

AI Tab Bar: 8 statuses (default, limit, recording, recorded, text, responding, actions, typing); light and dark master.

**Status:** Proposed as a variant / prop of DL **TabBar**.  
**Figma source:** 💬 Chat UI › AI Tab Bar — _AI Tab Bar Master › Darkmode=Off `80392:4168` · _AI Tab Bar Master › Darkmode=On `80821:21830` · default `80392:4482` · limit `80392:4484` · recording `80392:4486` · recorded `80392:4488` · text `80392:4490` · responding `80392:4492` · actions `80821:18082` · typing `80392:4494`.  
**Code today:** `NusukChat.TabBar` in nk-chat.js (built with: glass-full · radius-full · DL Icon mic / send / pause / delete-03).

## Props

| Prop | Notes |
|---|---|
| `status` | (default |
| `limit` |  |
| `recording` |  |
| `recorded` |  |
| `text` |  |
| `responding` |  |
| `actions` |  |
| `typing` | ) |
| `value` |  |
| `placeholder` |  |
| `limitText` |  |
| `message` | + actions: string[] + onAction(text, i) (status actions) |
| `onSend` | ({type,text\|duration}) |
| `onStop` |  |
| `respondOnSend` |  |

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

---

# Text  ·  *Proposed*

Answer text with question echo and “تعديل الإجابة”.

**Status:** Proposed as a variant / prop of DL **ChatMessage**.  
**Figma source:** 💬 Chat UI › AI Chat Messages › Style=Text — User=User `80835:30455` · User=Nusuk `80601:9158`.  
**Code today:** `NusukChat.Text` in nk-chat.js (built with: Light/Body/One · _Button Trail + edit-02 · Footer actions copy-01 / thumbs-up / thumbs-down).

## Props

| Prop | Notes |
|---|---|
| `from` |  |
| `text` |  |
| `question` | optional  |
| `editable` | optional  |
| `onEdit` | optional  |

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

---

# Voice  ·  *Proposed*

Voice message: the 42 Ink play button and the waveform (bars on Surface/Longing, played at 100%, the rest at 30%); the duration is in the play button's label.

**Status:** Proposed as a variant / prop of DL **ChatMessage**.  
**Figma source:** 💬 Chat UI › AI Chat Messages › Style=Voice — User=User `80392:4534` · User=Nusuk `80601:9269`.  
**Code today:** `NusukChat.Voice` in nk-chat.js (built with: surface-illumination waveform · surface-10-ink play).

## Props

| Prop | Notes |
|---|---|
| `from` |  |
| `duration` |  |
| `progress` |  |
| `question` | optional  |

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
