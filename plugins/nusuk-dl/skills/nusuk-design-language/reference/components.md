# Nusuk DL · component cards

Every coded component card in one file; search `# <Name>` (for example `# StatusSheet`). Each card is its own folder, with a preview page, in the GitHub repo (components/<Name>/) and the packages.

Contents: AddToCartCTA · Alert · AppNotification · Avatar · AvatarGroup · BentoGrid · BottomNav · BottomSheet · Button · CardsList · CardsSlider · Categories · CategoryChips · CategoryTile · ChatMessage · Checkbox · Chip · CircularProgress · CollapsedSection · CountBadge · CustomerFeedback · DateRange · DayList · DayPicker · DayTab · DetailsListItem · Device · DirectionSheet · DropdownItem · EmptyState · FaceTile · FeatureBox · FeaturedAirport · FeaturedHeader · FeedbackEmojis · FileUploader · FlightTicket · FromTo · FullscreenSheet · Glass · GlassBG · Guide · HeaderTabs · Hint · HintWidget · HotelCard · Icon · InfoTile · Leaderboard · ListSideBySide · LoginForm · MapPin · MediaCard · MemberCard · NoticeBar · NpsScale · Nudge · NusukCard · OptionCard · Page · Pagination · PaymentDetails · PlaylistCard · PlaylistRow · PrayCard · PrayerLiveActivity · PriceOptions · ProductTile · ProgressRing · QRCodeStatus · QuoteWidget · Radio · RatingBar · ReasonSelection · RequestCard · ReviewCard · ReviewSummary · Ribbon · SectionError · SectionHeader · SectionTitle · SelectCard · ServicesBox · SoundPlayer · StartJourney · StatusChip · StatusSheet · StepCard · Steps · SupportSheet · Switch · TabBar · TextField · TimeSlot · Toolbar · UpcomingRequests · VerticalStepper · VisaUserBlock


---

# AddToCartCTA

The cart control on product cards and rows: add, a quantity stepper, remove, or notify me.

**Figma source:** [🃏 Cards › Add to Cart CTA](https://www.figma.com/design/mg7egvNbr2ciMP04Ig2XDl/?node-id=70399-6858) (Status: arrow, cart, Status7, one, many, Remove, Notify me). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**19 November 2026 (the DL Advisor's comments on the design system page):** icons follow Figma: buy and remove at the right of the label, notify at the left.

**17 November 2026, 21:35, rebuilt:** every status is now an instance of CTA Secondary XS, so the sizes are the CTA's. `arrow` and `cart` are 42 (cart takes `shopping-basket-add-01` 18); `one` and `many` are 138 on Glass BG, `one` with a destructive icon-only `delete-01` 18; `remove` puts `shopping-basket-remove-01` 16 before «إزالة» (70); `notify-me` puts `notification-02` 16 after «نبهني عند التوفر» (138); `buy` (Status7) is unchanged (71).

## Props

| Prop | Type | Notes |
|---|---|---|
| `status` | `'cart' \| 'arrow' \| 'buy' \| 'one' \| 'many' \| 'remove' \| 'notify-me'` | `one` shows remove (`delete-01`) instead of minus. `buy` is Figma's Status7: Secondary XS, icon left `shopping-basket-add-01`, «اشتر» (F99) |
| `count` | `number` | The quantity |
| `onBuy` | `fn` | `buy`; falls back to `onAdd` |
| `onAdd / onIncrease / onDecrease / onRemove / onNotify` | `fn` | Actions |
| `label, removeLabel, increaseLabel, decreaseLabel` | `string` | Accessible names (Arabic by default) |

## Sizes

| Status | Width | Icon |
|---|---|---|
| arrow, cart | 42 | `arrow-left-02`, `shopping-basket-add-01` 18 |
| buy | 71 | `shopping-basket-add-01` 16, leading |
| one | 138 | `delete-01` 18 in a destructive icon-only button; plus 16 |
| many | 138 | minus and plus 16 |
| remove | 70 | `shopping-basket-remove-01` 16, leading |
| notify-me | 138 | `notification-02` 16, trailing |

## Native

iOS: one `NusukAddToCart` view over `NusukButton` (Secondary XS); the stepper is an `HStack(spacing: 8)` 138 × 30 on the glass fill, `.environment(\.layoutDirection, .leftToRight)`, the number `.frame(maxWidth: .infinity)`. Android: a `Row(Modifier.width(138.dp), horizontalArrangement = spacedBy(8.dp))` inside `CompositionLocalProvider(LocalLayoutDirection provides Ltr)`; announce the new quantity (`stateDescription`).

## Use

- Move from `cart` to `one` in place when the person adds an item.
- Announce the new quantity to screen readers.
- Use `notify-me` when the product is out of stock.

## Don't

- Do not mirror the stepper in Arabic: minus, number, plus read left to right.
- Do not pre-fill a quantity above one.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# Alert

An inline message in a coloured box: information, success, warning, error, or a neutral notice.

**Figma source:** [‼️ Status Handlers › Alerts](https://www.figma.com/design/9yOrGPTn04ZTx3uiDZ5d9o/?node-id=68392-32017) (Type Info, Success, Warning, Error, Primary) on `_Alert` (booleans Icon, Heading, Close, Below Buttons). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**17 November 2026:** `stacked` mirrors [`_Alert`](https://www.figma.com/design/9yOrGPTn04ZTx3uiDZ5d9o?node-id=68759-3359) Type=System Update, re-read today: the 24 glyph above the heading, the message and the buttons under it (an update notice inside a page).

**14 November 2026, night: rebuilt to Figma.** Primary is the neutral Default palette (it was gold in code); the message is `notes-1-light` in `text-heading` (it was `notes-1-regular` in `text-subtle`); the icons are Figma's Hugeicons; Below Buttons are a Primary SM and a Ghost SM (code had one Secondary XS); Close and an icon-less alert are new.

## Figma

- Box: padding 18, gap 12, radius 18, 1 px border; top-aligned. Icon 20 at the start, body, Close (16 `cancel-01`, `alerts-icons-default`) at the end.
- Body: content, then Below Buttons 18 under it. Content: heading `body-2-regular` in the alert's text colour, message `notes-1-light` in `text-heading`, 8 apart. Below Buttons: Primary SM at the start, Ghost SM, 12 apart.

| Type | Surface | Border and icon | Heading | Icon |
|---|---|---|---|---|
| info | `alerts-surface-info` | `alerts-icons-info` | `alerts-text-info` | alert-circle |
| success | `alerts-surface-success` | `alerts-icons-success` | `alerts-text-success` | checkmark-circle-02 |
| warning | `alerts-surface-warning` | `alerts-icons-warning` | `alerts-text-warning` | spam |
| error | `alerts-surface-error` | `alerts-icons-error` | `alerts-text-error` | alert-02 |
| primary | `alerts-surface-default` | `alerts-icons-default` (icon `icons-black`) | `alerts-text-default` | alert-circle |

## Props

| Prop | Type | Notes |
|---|---|---|
| `type` | `'info' \| 'success' \| 'warning' \| 'error' \| 'primary'` | Default info |
| `title` | `string` | The heading; leave it out to hide it |
| `children` | `node` | The message |
| `icon` | `boolean` | Default true; the tracker's alert has none |
| `primary`, `onPrimary` | `string`, `() => void` | Primary SM button |
| `secondary`, `onSecondary` | `string`, `() => void` | Ghost SM button |
| `action`, `onAction` | `string`, `() => void` | Same as `secondary` / `onSecondary`, kept for earlier code |
| `onClose` | `() => void` | Shows the Close icon |
| `stacked` | `boolean` | `_Alert` Type=System Update: the glyph grows to 24 and sits above the heading |

## Use

- Say what happened and what to do, in the message; one or two lines.
- `role="alert"` for error and warning, `status` for the rest.

## Don't

- Do not use an alert for a passing confirmation; use a toast or the status sheet.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# AppNotification

An in-app notification row with time, title, body and type icon.

**Figma source:** 🛎️ Notifications › App Notification, Notification Slots (also Live Activities and Dynamic Island sets for prayer time, Athkar and Quran). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

## Props

| Prop | Type | Notes |
|---|---|---|
| `time` | `string` |  |
| `title` | `string` |  |
| `children` | `text` |  |
| `active` | `boolean` | Unread |
| `iconName` | `string` |  |

## Use

- Timely and contextual: after prayer, before the visit.

## Don't

- No guilt, FOMO or streak reminders.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# Avatar

A person or account: initials, icon, picture or emoji, five sizes.

**Figma source:** 👩🏻‍💻 Avatar › Avatar (Kind × Size × State). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**19 November 2026 (the DL Advisor's comments on the design system page):** Kind × Size × State as Figma has it: initials, icon (`kind: 'icon'`, `iconName`), picture (`src`) and emojis (`emoji`). An avatar without a picture can take a Quran colour (`color`: mint, sky, sand, rose, peach, orchid, citrine, fog, lavender). Previews use real photos wherever Figma has one.

**7 December 2026 (Figma re-read):** initials follow the Avatar set again: XS `notes-1-regular` 14, SM `headline-2-regular` 20, MD `display-2-regular` 28, LG and XL `hero-regular` 48 (were 12 / 20 / 20 / 20 / 20). A resized SM scales with it (`px={38}` gives 18). The fit rule stays: the size shrinks so long initials never clip.

## Props

| Prop | Type | Notes |
|---|---|---|
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | 24 / 42 / 56 / 72 / 100, as Figma (corrected 8 November 2026; before, code used 24–72) |
| `px` | `number` | Resized instance, e.g. 38 in toolbars and cards |
| `initials` | `string` | One or two letters, or a counter (`+3`). Fits by itself: see Initials below |
| `icon` | `boolean` |  |
| `src` | `string` |  |
| `state` | `'positive' \| 'negative'` | Negative (default) = white fill; Positive = `surface-02-ivory`. Shadow/SM |
| `ink` | `boolean` | Ink fill, white icon (the Icon avatar in Group Users) |
| `ring` | `'ink' \| 'white'` | 1.36px ring, used for the +N avatar |
| `name` | `string` |  |
| `kind` | `'initials' \| 'icon' \| 'picture' \| 'emojis'` | Figma Kind (19 November 2026). `'icon'` draws `iconName`; a picture comes from `src` and an emoji from `emoji`, whatever `kind` says |
| `iconName` | `string` | `kind: 'icon'` or `icon`: the DL icon, default `user-03` |
| `emoji` | `string` | An emoji, or the URL of a rendered emoji image |
| `color` | `string` | A Quran colour (`mint`, `sky`, `sand`, `rose`, `peach`, `orchid`, `citrine`, `fog`, `lavender`) or any CSS colour, for avatars without a picture |

## Use

- Initials follow the name's script.

## Initials (14 November 2026)

UX's answer to the iOS review: initials scale down to fit and keep 4–8 px of space at the sides.

| Avatar | Style | Space a side | Shrinks when |
|---|---|---|---|
| XS 24 | `notes-2-regular` 12 | 4 | the text is wider than 16 (three characters, such as `+12`, draw at 9) |
| Resized under 40 (38 in toolbars and cards) | `notes-1-regular` 14 | 4 | wider than 30 |
| SM 42 | `headline-2-regular` 20 | 4 | wider than 34 (`+99` draws at 18) |
| MD 56 · LG 72 · XL 100 | `headline-2-regular` 20 | 8 | wider than 40 / 56 / 84 |

The font shrinks; the text is never clipped and never goes below 9 px. Code estimates 0.62 em per character; iOS and Android measure the string and do the same. The avatar's name (`name`) is what a screen reader reads, never the initials alone.

## Don't

- Do not use avatars as decoration.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# AvatarGroup

Overlapping avatars for groups and companions.

**Figma source:** 🧭 Navigation › Group Users · 🛎️ Notifications › Group Users · 🪁 Booking Experience › 🏖️ Tickets and Reservation › User Group (read 14 November 2026). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**5 December 2026:** the 🏖️ Travel file is now [🪁 Booking Experience](https://www.figma.com/design/ozi4A2gUbVXbzbUJ3MF4uU/?node-id=70393-17066) (same file, renamed); its parts live on the 🏖️ Tickets and Reservation page. No change to this component.

**19 November 2026 (the DL Advisor's comments on the design system page):** the last avatar is on top of the stack, as Figma draws it. Avatars without a picture take the Quran colours in turn (mint, sky, sand, rose, peach, orchid, citrine, fog, lavender); `colors={false}` keeps them white.

## Props

| Prop | Type | Notes |
|---|---|---|
| `people` | `(string \| { src, initials, icon })[]` | Initials; `''` gives the icon avatar |
| `px` | `number` | Avatar size, 38 by default (Figma sm resized) |
| `more` | `string` | +N avatar with a ring |
| `first` | `'icon'` | Ink icon avatar first (Group Users) |
| `label` | `string` | Text beside the stack, `body-1-light` (أنت و) |
| `max` | `number` | Overlap −15px; the stack reads left to right as in Figma |
| `preset` | `'travel' \| 'travel-active'` | 🏖️ Travel › User Group: Active Off sizes 42 · 42 · 42 · 56 · 42 · 42 · 42, Active On 24 · 42 · 56 · 72 · 56 · 42 · 24; overlap 9, 1.5 px white ring, the middle on top |
| `sizes` | `number[]` | One size per avatar |
| `caption` | `string` | Travel: a `body-2-regular` row above the group with the XS icon avatar, 8 apart. Figma's sample is «%s، و%s مرافقين»; write the count with the Arabic plural rules (one, two, few, many) |
| `ring` | `'ink' \| 'white'` |  |
| `state` | `'positive' \| 'negative'` |  |
| `colors` | `boolean` | `false` keeps avatars without a picture white; by default they take the Quran colours in turn (19 November 2026) |

## Use

- Show the count of the rest.

## Don't

- Do not show strangers' faces; companions only.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# BentoGrid

A mixed grid of four media cards (wide, two halves, wide) and an optional "Show more".

**Figma source:** 🃏 Cards › Partials (`mg7egvNbr2ciMP04Ig2XDl`) › Bento Grid (402 × 940, three slots). Read 9 November 2026.

## Anatomy

- Wide 386 × 220, halves 189 × 330, wide 386 × 220, gap 8, side padding 8, fade surface
- `more`: Secondary MD full-width button

## Logic

- Desire: curated content.
- Hierarchy by size, not by colour.
- Data: one CMS section = `{ pattern, title, tag?, actionLabel?, items[] }` (see Page).

## Don't

- Do not restyle the cards inside; configure them.
- Do not nest a pattern inside another pattern.

## Native

iOS: a `Section` in a `ScrollView`/`List` with a horizontal `ScrollView` + `LazyHStack` for rows. Android: a `LazyColumn` item with a `LazyRow` (contentPadding 8 dp, spacedBy 8 dp). Rows snap to items.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# BottomNav

The floating bottom navigation: a glass capsule of destinations with one optional round button, new on 10 November 2026.

**17 November 2026 — glass as Figma builds it:** the Primary bar is [Glass BG](https://www.figma.com/design/avzbRTP9CgpbbO8NgU5Ymo?node-id=65346-1296) `bar` glass (OS shadows + Glass Effect, no fill); Primary/Small, Marketplace, Filters and Inner Pages bars, the round button and the current tab pill are `field` glass. The current tab pill draws no blur of its own (it sits inside the bar's). `glass={false}` draws Glass Off for Android. See GlassBG.

**14 November 2026:** the Figma set `Buttom Navigation` is gone. Its screens are now `Tab Bar › Active` = Landing, Travel, Content and Market/Cart +, all built on the private `_BottomTab master` (Mode Primary, Primary/Small, InnerPage, Marketplace, Interactions, Actions × Darkmode) and `_Tab` (Style Default, Current, Icon Only, Pill × Darkmode). What changed:

- Bar 402 × 95 (was 106), padding 18 / 18 / 26 / 18, gap 20 (was 12). Behind it a progressive blur, no fill (18 November 2026; was a 24 background blur with a white-to-clear haze, and before that Ink at 40%).
- Current tab: the solid icon in `icons-illumination`, the label in `text-link` at Light, two glows under the icon (white 25, `surface-longing` 13). Until now the label kept its colour.
- Tabs. Landing: اليوم · السفر · الحرمين · السوق · الكل (حسابي left the bar). Travel (was Journey): السفر · الطيران · الفنادق · التجارب. Content: اكتشف · الصوتيات · الفيديو · الإرشاد. Travel and Content now open with their first tab current.
- Primary/Small: icon-only tabs 61 × 40 in a 48 capsule, round button 48 (was 44).
- `screen="journey"` still works and means `travel`.

**Figma source:** 🧭 Navigation › Tab Bar (Active Landing, Travel, Content, Market/Cart +) on `_BottomTab master` and `_Tab`. Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**19 November 2026 (the DL Advisor's comments on the design system page):** only the container is glass; the tabs and buttons inside it draw no background of their own and follow the bar's dark mode.

**15 November 2026, evening:** new screen `inner-pages` (Figma Tab Bar › Inner Pages on `_BottomTab master` Mode=InnerPage): a 40-high glass pill with four icon actions (44 × 38) at the end and the 40 Nusuk AI circle at the start; pass `actions` (`{icon, label, onClick}`). `_Tab` and `_BottomTab master` now have `Darkmode` (labels Text/Inverse in dark, text style Notes 2, IBM Plex): the dark recipe code used is now Figma's (N22 closed). The bar carries no shadow of its own; only Glass BG's (N7 closed). Figma: unpublished edits in 🧭 Navigation.

**18 November 2026 (Moha): no solid fill behind the bar.** What scrolls under it is blurred progressively, strongest at the screen's bottom edge and fading to nothing toward the content: two stacked backdrop layers, a 4 px blur masked over most of the band and a 16 px blur on the outer half, reaching 24 past the bar. The bar's own glass is unchanged. Native: a progressive (variable) blur material behind the bar, not a tinted fill.

## Props

| Prop | Type | Notes |
|---|---|---|
| `screen` | `'landing' \| 'travel' \| 'content' \| 'marketplace' \| 'search' \| 'inner-pages'` | Picks the Figma Tab Bar variant and its default tabs (`journey` = `travel`) |
| `actions` | `{icon, label, onClick}[]` | `inner-pages`: up to four icon actions |
| `ai` | `boolean` | `inner-pages`: false hides the Nusuk AI circle |
| `size` | `'nr' \| 'sm' \| 'xs'` | NR 62 high with labels; SM and XS 48 high, icons only (Mode Primary/Small) |
| `tabs` | `NavTabItem[]` | Replaces the items: icon, label, special |
| `active / onChange` | `number / fn` | Current tab |
| `standalone` | `boolean` | The round button beside the bar (returns to Today) |
| `nudge` | `string \| node` | One announcement above the bar |
| `total / people / more` | `string / array / string` | Marketplace: the cart summary |
| `placeholder` | `string` | Search: the field |
| `cartLabel` | `string` |  |
| `homeIndicator` | `boolean` |  |
| `label` | `string` |  |
| `onCart` | `() => void` |  |
| `onNudge` | `() => void` |  |
| `onStandalone` | `() => void` |  |
| `standaloneIcon` | `string` |  |
| `standaloneLabel` | `string` |  |
| `glass` | `boolean` | `false` = Glass BG Glass=Off (Android): blur 5 px, `glass-fill-off`, `glass-android` (17 November 2026) |

## Use

- Five destinations at most; labels of one word.
- Keep the system home indicator; the bar sits above the safe area.
- Marketplace: real total and real items only.

## Don't

- Do not give it a background colour: it floats on glass.
- Do not loop the special icon (N16).
- Do not use it together with the older TabBar on one screen (N14).

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# BottomSheet

The sheet container with grabber for filters, details and short tasks.

**Figma source:** [‼️ Status Handlers › Bottom Sheet BG](https://www.figma.com/design/9yOrGPTn04ZTx3uiDZ5d9o?node-id=69025-3308) (Top Action Grabber, Arrow, Static, and the Arrow Direction swap) · 🧭 Navigation › Direction Sheet (Restore, Login, 2 Options, Details, Session timeout, Filter) · ⬆️ Modals & Sheets (Fullscreen sheets, Auxiliary task, Terms). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**17 November 2026:** the grabber sits 5 from the top of its 26 band (it was centred); `topAction` adds Arrow (a 24 `arrow-up-01` in a 39 band) and Static (no band); `overlay="soft"` puts Overlay/Soft behind.

## Props

| Prop | Type | Notes |
|---|---|---|
| `title` | `string` |  |
| `children` | `node` | Sheet body |
| `topAction` | `'grabber' \| 'arrow' \| 'static'` | Default `grabber` |
| `arrow` | `'up' \| 'down'` | Arrow Direction. Default up |
| `arrowLabel` | `string` | Name of the arrow button; default «توسيع» or «تصغير» |
| `onArrow` | `() => void` | |
| `overlay` | `'backdrop' \| 'soft'` | Default the backdrop (50%); soft is 12% |

## Use

- Short tasks only; long tasks get a full-screen sheet with Close.

## Don't

- Do not stack sheets.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# Button

The call to action. Primary for the one main action, Secondary for the alternative, Ghost for low-emphasis actions. `fate` makes any of them destructive.

**Figma source:** 🕹️ Buttons › CTA (320 variants: Kind × Size × State × Icon × Fate), built on `_Button Trail` (44 variants). Colours come from the Buttons library's own collection `Buttons Colors` (Light / Dark / Green modes). Sizes come from `Buttons Setup` (XS / SM / MD / LR modes). Insert the component from the library in Figma. This card mirrors it for concepts, decks and code.

**18 November 2026 (Golf Carts review, builder rule):** the 48 tap area is a `::after` layer that needs `position: relative`. Never `all: unset` a DL button or any DL component: the layer then covers its neighbours.

**14 November 2026:** every case of the master is now reachable. The Figma master of masters (`_Button_Master Of Masters`) has nine booleans: Leading Icon, Trailing Icon, Icon Only, Show Text, Show Price, Show Apple Pay, Nafath Icon, Show Absher, Glass Effect. Code adds `icon="both"`, `price`, `mark` and `glass`, and composes kind × `fate` × `tone` × `onDark` so the combinations `_Button Trail` does not list also work (table below). Token fixes: `button-fate-surface` is `Alerts/Surface/Solid Error` at 10% (#ff41361a, was #fff2f1) and `button-secondary-surface-on-dark` is Slate at 70% (#303336b3).

**17 November 2026:** the `glass` prop blurs 5px behind the button (`Glass/Andriod Blur` is 10 in Figma; CSS blur is half the Figma radius). It was 10px.

**11 November 2026:** padding is smaller. Side padding 28 / 22 / 18 / 14 (was 32 / 30 / 22 / 16); icon side 24 / 20 / 16 / 12 (was 26 / 24 / 20 / 14). Icon-only and loading buttons use the icon-side value on both sides (widths 74 / 66 / 56 / 42).

**10 November 2026:** the icon side uses `button-padding-icon-*` on every filled button with a left or right icon, not only destructive ones.

## Props

| Prop | Type | Notes |
|---|---|---|
| `kind` | `'primary' \| 'secondary' \| 'ghost'` | Primary: `button-primary-surface` (Ink). Secondary: `button-secondary-surface` (Ivory at 70%). Ghost: no fill, no side padding, underlined label (`Regular/Body/Two Underline`), destructive Ghost included (8 Nov) |
| `size` | `'lr' \| 'md' \| 'sm' \| 'xs'` | Height 48 / 44 / 38 / 30 on phones and tablets (Wide 54 / 48 / 38 / 26; changed 9 November 2026). Side padding 28 / 22 / 18 / 14. Gap 8 / 8 / 8 / 4 (`button-height-*`, `button-padding-*`, `button-gap*`) |
| `state` | `'default' \| 'disabled' \| 'loading' \| 'focused'` | Disabled shows at 40% opacity. Loading collapses to an icon-only button (widths 74 / 66 / 56 / 42) with the spinner at the icon-only size; Primary and Secondary stay at full opacity, Ghost loading is 40%, as in Figma. `focused` shows the focus ring (Figma draws Focused the same as Default; see B10) |
| `icon` | `'none' \| 'left' \| 'right' \| 'only'` | Icon 20 / 20 / 18 / 16, icon-only 26 / 26 / 24 / 18 (`button-icon-*`) |
| `iconName` | `string` | Glyph for the icon |
| `fate` | `boolean` | Destructive. Secondary and Primary get `button-fate-surface` + `button-fate-content`. Ghost gets the red label. The icon side uses `button-padding-icon-*` (24 / 20 / 16 / 12), the same as a non-destructive button: start for `left`, end for `right`, both sides for `only` and loading (widths 74 / 66 / 56 / 42) |
| `onDark` | `boolean` | Figma `Light=On` (Buttons Colors › Dark). Use on photos, video and ink surfaces |
| `tone` | `'default' \| 'green'` | Figma `_Button Trail` Style=Green Default (with `kind="primary"`) and Green Ghost (with `kind="ghost"`), Buttons Colors › Green: `button-green-surface` + `button-green-content`, `button-green-ghost-content` (underlined). Fails contrast today (B12) |
| `icon="both"` | | Leading and trailing icon (master Leading Icon + Trailing Icon). `trailingIconName` sets the end glyph; by default it is `iconName` mirrored. Icon-side padding on both sides |
| `price` | `string \| number` | Master `Show Price`: the riyal symbol (`riyal` icon, icon size) and the amount, gap 4, before the label. Pass the amount already formatted ("1,300") |
| `mark` | `'apple-pay' \| 'nafath' \| 'absher'` | Master `Show Apple Pay` ("Pay" in the system font, before the label; accessible name "Apple Pay"). The Apple logo glyph (U+F8FF) exists only in Apple fonts, so code adds it only on Apple devices; elsewhere it would draw an empty box. In the iOS app use the system `PKPaymentButton`, as Apple's guidelines require, `Nafath Icon` and `Show Absher` (after the label, icon height, width from the glyph). For the full Apple Pay, Google Play or App Store badge use Special CTA instead |
| `glass` | `boolean` | Master `Glass Effect` (`Glass BG` Glass=Off, the cross-platform fallback): `glass-android` inset shadow and `blur-md` backdrop blur. Filled buttons only; ghost ignores it |
| `full` | `boolean` | Stretch to the container |
| `children` | `text` | The label: names the outcome ("Book your visit"), never "OK" or "Submit" |
| `ariaLabel` | `string` |  |
| `className` | `string` |  |
| `disabled` | `boolean` |  |
| `flipIcon` | `boolean` |  |
| `onClick` | `() => void` |  |
| `trailingIconName` | `string` | Trailing glyph when icon='both' (default: iconName mirrored). |
| `type` | `'button' \| 'submit' \| 'reset'` |  |
| `label` | `string` | Older name for `ariaLabel` on icon-only buttons |

Labels use `body-2-regular` (16px) at every size, as in Figma.

## Every combination

`_Button Trail` lists 11 style × darkmode pairs. Code composes the same tokens, so the 7 pairs Figma leaves out also work:

| Style | On light (`onDark` off) | On dark (`onDark`) |
|---|---|---|
| Primary | Trail Default, Darkmode=Off | Trail Default, Darkmode=On |
| Secondary | Trail Secondary, Darkmode=Off | Trail Secondary, Darkmode=On |
| Ghost | Trail Ghost, Darkmode=Off | Trail Ghost, Darkmode=On |
| `fate` Primary / Secondary | Trail Fate, Darkmode=Off | Trail Fate, Darkmode=On |
| `fate` Ghost | Trail Fate Ghost | **not in Figma**: `button-fate-content-on-dark` |
| `tone="green"` Primary | **labelled Darkmode=On in Figma only** (it uses the Light mode) | same tokens (Green mode does not change on dark) |
| `tone="green"` Ghost | Trail Green Ghost | **not in Figma**: same green label |
| `tone="green"` Secondary | **not in Figma**: `button-green-secondary-*` (Green › Secondary Surface exists, no variant uses it) | same |

CTA (the public set) exposes Kind × Size × State × Icon × Fate only: Green, on-dark, Fate Ghost on dark, both icons, price, marks and glass are reached in Figma through `_Button Trail` and the master, not through CTA. Known issues B14, B15 and F2.

## Use

- One Primary per screen or sheet. LR for the main screen action, MD by default, XS inside cards and rows.
- MD, SM and XS carry tap padding to 48 (44 in the top bar); nothing to add.
- Loading keeps the place and announces busy. Use it for anything over 300ms.
- Pair Primary with Secondary for a choice. Ghost is for a third, quieter action.
- `fate` only for actions that remove or cancel something: cancel booking, delete, leave group.

## Don't

- Never restyle colour, radius or font size. Need a new look? Request it.
- Do not disable the main action to hide validation. Let people submit, then show what to fix.
- Do not use Title Case. Sentence case only.

## Known issues (kept exact from Figma)

- **Dark themes:** `button-primary-content` maps to `Text/Inverse`, which stays white while `button-primary-surface` inverts to white. The result is a 1:1 label. Logged for the DL team as C7; the removed `Buttons/Text/Primary` inverted correctly, so this is a regression with a one-alias fix in Figma.
- **Destructive** (`fate`): 3.2:1 in light themes, with or without `onDark` (C8).
- **Secondary on dark** (`secondary` + `onDark`): 1.6:1 in dark themes (B7). Avoid until fixed.
- **Green** (`tone="green"`): 2.6:1 in light themes, 1.1:1 in dark themes (B12). Use only with an icon and a short verb until Figma darkens it.
- **Ghost + Fate + Icon right** is 24px tall in Figma at every size (B13). Code keeps the size height.
- **Focused** (B10): Figma's Focused variant looks the same as Default. Code draws a 2px ring, offset 2px, because keyboard focus must be visible (WCAG 2.4.7): Ink on light surfaces, white with `onDark` and on Ink fills. It was `surface-longing` until 9 November 2026 (1.87:1 on white).
- **On dark in dark themes** (B16): the `onDark` colours invert with the theme, so Ghost is white on white on an Ink surface and Primary turns dark on media.
- **Loading glyph**: Figma's Loading variant shows the `arrow-left-02` placeholder icon; code shows a spinner of the same size.
- Primary and Secondary fills come from `Glass BG` (Navigation=Primary Action), a flat fill with no glass effect, so CSS matches it exactly.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# CardsList

Stacked full-width media cards with an optional "Show more".

**Figma source:** 🃏 Cards › Partials (`mg7egvNbr2ciMP04Ig2XDl`) › Cards List (402 × 1160). Read 9 November 2026.

## Anatomy

- MediaCard 386 × 330 stacked, gap 8, side padding 8; no arrow in the title by default

## Logic

- Desire → intent: comparable offers.
- Same card type in one list so prices compare.
- Data: one CMS section = `{ pattern, title, tag?, actionLabel?, items[] }` (see Page).

## Don't

- Do not restyle the cards inside; configure them.
- Do not nest a pattern inside another pattern.

## Native

iOS: a `Section` in a `ScrollView`/`List` with a horizontal `ScrollView` + `LazyHStack` for rows. Android: a `LazyColumn` item with a `LazyRow` (contentPadding 8 dp, spacedBy 8 dp). Rows snap to items.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# CardsSlider

A row of media cards that scrolls sideways; `layout="grid"` gives the 2 × 2 grid used for videos.

**Figma source:** 🃏 Cards › Partials (`mg7egvNbr2ciMP04Ig2XDl`) › Cards Slider (402 × 430) and the 2 × 2 Video grid in Rawdah Landing. Read 9 November 2026.

## Anatomy

- Row: MediaCards 250 × 330, gap 8, side padding 8
- Grid: 2 columns, cards 189 × 250, gap 8

## Logic

- Desire realm: discovery of content and offers.
- Framing: the type pill tells what the card is before the title; no fake scarcity on prices.
- Data: one CMS section = `{ pattern, title, tag?, actionLabel?, items[] }` (see Page).

## Don't

- Do not restyle the cards inside; configure them.
- Do not nest a pattern inside another pattern.

## Native

iOS: a `Section` in a `ScrollView`/`List` with a horizontal `ScrollView` + `LazyHStack` for rows. Android: a `LazyColumn` item with a `LazyRow` (contentPadding 8 dp, spacedBy 8 dp). Rows snap to items.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# Categories

A section with a row of tiles that scrolls sideways: categories, products or faces.

**Figma source:** 🃏 Cards › Partials (`mg7egvNbr2ciMP04Ig2XDl`) › Categories (402 × 238). Read 9 November 2026.

## Anatomy

- Section title, then a row: side padding 8, gap 8, scrolls horizontally
- Items: `type` image (CategoryTile 120 × 140), product (ProductTile), face (FaceTile 154)

## Logic

- Functional or Emotional, by content (services vs gifts vs voices).
- Attention & Cognitive Load: one row, one kind of item.
- Data: one CMS section = `{ pattern, title, tag?, actionLabel?, items[] }` (see Page).

## Don't

- Do not restyle the cards inside; configure them.
- Do not nest a pattern inside another pattern.

## Native

iOS: a `Section` in a `ScrollView`/`List` with a horizontal `ScrollView` + `LazyHStack` for rows. Android: a `LazyColumn` item with a `LazyRow` (contentPadding 8 dp, spacedBy 8 dp). Rows snap to items.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# CategoryChips

A section of topic chips that wrap: Secondary SM buttons with a trailing icon.

**Figma source:** 🃏 Cards › Partials (`mg7egvNbr2ciMP04Ig2XDl`) › Categories (chips, 402 × 230). Read 9 November 2026.

## Anatomy

- Section title, then wrapped Secondary SM buttons (icon right), gap 8, side padding 8, aligned to the start

## Logic

- Desire realm: browsing topics.
- Low commitment: a chip only filters or navigates.
- Data: one CMS section = `{ pattern, title, tag?, actionLabel?, items[] }` (see Page).

## Don't

- Do not restyle the cards inside; configure them.
- Do not nest a pattern inside another pattern.

## Native

iOS: a `Section` in a `ScrollView`/`List` with a horizontal `ScrollView` + `LazyHStack` for rows. Android: a `LazyColumn` item with a `LazyRow` (contentPadding 8 dp, spacedBy 8 dp). Rows snap to items.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# CategoryTile

A tappable glass tile with an icon or image and a short label: services, categories and quick actions.

**Figma source:** Option Card_Master (Type Image, LR, SM, XS) on Glass BG (Navigation=Off) with Glass/Full. Read 9 November 2026.

**17 November 2026:** the tile surface is solid white with `Glass/Full`, as Cards build it. The old surface made the top half see-through and blurred it, which drew a white halo on the menu (Menu & Search review). Same class (`nk-gsurf`), new recipe; GlassBG `kind="card"` is the same surface.

## Props

| Prop | Type | Notes |
|---|---|---|
| `href` | `string` |  |
| `iconName` | `string` |  |
| `image` | `string` |  |
| `label` | `string` |  |
| `onClick` | `() => void` |  |
| `type` | `'image' \| 'lr' \| 'sm' \| 'xs'` |  |

## Anatomy

- Image: 120 × 140, padding 18/12, gap 12, icon slot 64, label `body-2-regular`
- LR: padding 18, gap 8, icon 24, `body-2-regular`
- SM: padding 18, gap 8, icon 20, `notes-1-regular`; 88 × 100 in Featured Actions, 85 × 100 in Services Box
- XS: radius 14, padding 12/8, icon 16, `notes-2-regular`
- Surface: Glass BG Navigation=Off (radial white rim + vertical white glass) and Glass/Full

## Logic

- Functional realm: shortcuts to a service people already intend to use. Keep labels to two short lines (use `\n`).
- Behaviour: reduces search cost (Attention & Cognitive Load). Order by frequency of use, not by org chart.

## Don't

- Do not mix tile sizes in one row.
- Do not use a tile for an action that changes data (book, pay); tiles navigate.

## Native

A button with an image/icon and label; minimum 48 dp target (SM and larger already are).

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# ChatMessage

A Nusuk AI or user message bubble, with loading and error states.

**Figma source:** 💬 Chat UI › AI Chat Messages (User × Style: Default, Short, Long, Loading, Voice, Error), AI Tab Bar, Chat Element, Try Nusuk AI. Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

## Props

| Prop | Type | Notes |
|---|---|---|
| `user` | `'ai' \| 'user'` |  |
| `style` | `'default' \| 'loading' \| 'error'` |  |
| `children` | `text` |  |

## Use

- AI explains why it suggests something; the person can always override.

## Don't

- AI quotes and cites; it never issues a fatwa or adjudicates a ruling.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# Checkbox

Select any number of options, or confirm one statement.

**Figma source:** 📻 Switches, Checkbox and Radio › Checkbox (Status × Size). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**5 December 2026 ([📻 Switches › Checkbox](https://www.figma.com/design/zhcTb4a0XbF3YeYF9XI6zw/?node-id=70408-108114), Checkbox Icon Master):** the box is now a **circle** (radius 44 on 18, 24 at LR), with a 1.5 line: Longing by default, Alerts/Icons/Error for an error; Selected is Illumination with a white `tick-02`; Disabled is Pearl (with a black tick when it was selected). ⬇️ Dropdown list still shows the square box until its library accepts the update (F141).

**19 November 2026 (the DL Advisor's comments on the design system page):** 8 between the box and its label at every size; the box aligns with the top of the label's first line, so a two-line label keeps it at the top; LR is 24. The preview is a Status × Size matrix, right to left by default.

**14 November 2026 (read from Figma):** 18 / 18 / 24 (`control-checkbox-*`), radius 4. Empty: no fill and a 1 px `surface-longing` line. Ticked: `surface-illumination` (gold) with a white `tick-02` 12 / 12 / 18 (was Ink). Disabled: `surface-03-pearl`, and when ticked an Ink tick at 50%. Error: a 2 px `alerts-icons-error` line, no fill. Label 14 / 16 / 18, gap 8 / 12 / 12. New `size` prop: `sm` (default), `md`, `lr`.

## Props

| Prop | Type | Notes |
|---|---|---|
| `checked` | `boolean` |  |
| `label` | `text` |  |
| `ariaLabel` | `string` | The name when there is no visible label |
| `status` | `'default' \| 'error' \| 'disabled'` |  |
| `size` | `'sm' \| 'md' \| 'lr'` | Figma Size; `sm` is the default |
| `onChange` | `(checked) => void` |  |

## Use

- The whole label is the target.
- The control is 16–27 high and carries tap padding to 48 × 48. Stack them in rows at least 48 high.

## Don't

- Never pre-tick consent or marketing boxes.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# Chip

A short status or category label: Default, Pending, Success, Info, Error, Gold or White, soft or solid.

**Figma source:** [🍟 Chips › Chips](https://www.figma.com/design/VVGHy0fAHuPqL6dhBD5Ai6/?node-id=72392-427) (128 variants: State × Size × Icon × Solid × Background). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**24 November 2026 (Figma re-read):** Solid On exists for **Gold only** (16 of the 128 variants); `solid` on any other state now draws the soft chip. The default icon is `arrow-left-02` for every state, at the start (right in RTL), as `_Chips Master Souce` Icon=Right draws it. The side padding below is now in the code too: until today `bundle.css` still had 12 / 14 / 14 / 16 (icon side 10 / 12 / 12 / 14), although this card already listed the new values. White is a white fill with Default text. Figma note for the DL Manager: Pending SM with an icon has 8 / 10 where every other SM has 10 / 8.

**15 November 2026, evening:** side padding follows `_Chips Setup` as published: 8 / 10 / 12 / 14 (`Glob Whitespace`), 6 / 8 / 10 / 12 on the icon side (`Icon-Side Whitespace`); was 12 / 14 / 14 / 16 and 10 / 12 / 12 / 14. Heights 18 / 20 / 24 / 28, text 10 / 12 / 12 / 14, gaps and icons unchanged (tokens 3.9).

## Props

| Prop | Type | Notes |
|---|---|---|
| `state` | `'default' \| 'pending' \| 'success' \| 'info' \| 'error' \| 'gold' \| 'white'` |  |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lr'` | 18 / 20 / 24 / 28px; text 10 / 12 / 12 / 14; side padding 8 / 10 / 12 / 14, 6 / 8 / 10 / 12 on the icon side (15 Nov 2026); gap 4 / 4 / 4 / 6; icon 12 / 14 / 14 / 16 (Chips `_Chips Setup`, 9 November 2026). Cards use `xs` |
| `iconName` | `string` | Any DL icon. Default `arrow-left-02` (24 Nov 2026) |
| `icon` | `boolean` | Show the status icon |
| `solid` | `boolean` | Solid fill. Gold only (Figma has no other Solid variants, 24 Nov 2026) |
| `background` | `boolean \| 'bare'` | false = outline; `'bare'` = Figma Background Off (no fill, no padding) |
| `children` | `React.ReactNode` |  |

## Use

- One or two words. Pair status colour with an icon or word, never colour alone.
- Gold marks what Nusuk recommends; use it sparingly.

## Don't

- Do not use chips as buttons.
- Do not invent new colours; the seven states cover every case.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# CircularProgress

A determinate ring for a process whose completion can be measured: an upload, a download, a sync.

**Figma source:** [🧭 Navigation › Circular progress indicator](https://www.figma.com/design/7qHX6LqdotAU59Jr5UIsfw/?node-id=2402-18252) (Progress 0, 10, 30, 50, 80 × Darkmode Off, On), new on 17 November 2026. The set was being edited while it was read (it had Flat and Wave types earlier the same day; at 20:00 it has one type and no 100), so treat this card as Proposed until the set is published. Its variant labels (0, 10, 30, 50, 80) still don't match the values drawn (0%, 20%, 50%, 75%, done) (F92).

## Anatomy (re-read 17 November 2026, 20:55)

- 44 square, 3 stroke drawn inside (centre radius 20.5), round caps.
- 0: a whole `surface-03-pearl` ring.
- Otherwise the active arc (`surface-longing`) runs clockwise from 15° after 12 o'clock to 360° × value; after a 15° gap the track (`surface-03-pearl`; Darkmode On `surface-01-white`) runs back to 12 o'clock. Figma's 50% variant is turned 15° from the others (F106); code follows the 20% and 75% variants.
- The value in the middle: `notes-2-regular`, `text-content` (Darkmode `text-inverse`).
- Done: a `surface-longing` disc with a white 24 `tick-02`.

## Props

| Prop | Type | Notes |
|---|---|---|
| `value` | `number` | 0–1 (or 0–100) |
| `dark` | `boolean` | Darkmode On: white track |
| `text` | `string` | The text in the middle (default: the percentage) |
| `label` | `string` | Accessible name; the value is announced |

## Use

- Use the same ring for every instance of one process, as Figma's description asks.
- Pair it with words for anything longer than a few seconds: what is happening and what happens next.

## Don't

- Do not use it for a step count: that is ProgressRing.
- Do not spin it when the duration is unknown; use the loading state of Button.
- The Wave option in Figma's description has no variant yet; code draws only the flat ring.

## Native

iOS: `ProgressView(value:)` with a custom `ProgressViewStyle` drawing two trimmed `Circle` strokes (3 pt, round caps). Android: Material 3 `CircularProgressIndicator(progress = { v }, strokeWidth = 3.dp, gapSize = …, trackColor = …)`; set the colours to the DL tokens.

## You provide

The value and the words around it. Colour, size and stroke come from the tokens and are not props.


---

# CollapsedSection

An accordion row for FAQs, policies and long details.

**Figma source:** ⬆️ Modals & Sheets › Collapsed Section (Status × Background). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

## Props

| Prop | Type | Notes |
|---|---|---|
| `title` | `string` |  |
| `open` | `boolean` |  |
| `background` | `boolean` |  |
| `children` | `node` |  |

## Use

- Titles are questions or clear nouns.

## Don't

- Do not hide required information in a collapsed section.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# CountBadge

A small number on a tab or icon.

**Figma source:** 🎹 Tabs › Number Notification (Default, Alert, Success, Gold, White). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

## Props

| Prop | Type | Notes |
|---|---|---|
| `status` | `'default' \| 'alert' \| 'success' \| 'gold' \| 'white'` |  |
| `children` | `number` |  |

## Use

- Show counts the person can act on.

## Don't

- Do not use red counts to create urgency.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# CustomerFeedback

The rating sheet: service header, CSAT faces, optional NPS row, reasons after a low score, comments, and the two actions.

**Figma source:** [⭐️ Rating & CSAT › Customer Feedback](https://www.figma.com/design/aBwaxX7ipeurOVoQXNC2Kl?node-id=76392-4735) (unpublished, 16 November 2026), with the flow in [Customer Feedback_Mobile](https://www.figma.com/design/aBwaxX7ipeurOVoQXNC2Kl?node-id=76392-4868) (Default, Unsatisfied, Satisfied, Very Satisfied) and the reasons in [NPS Survey](https://www.figma.com/design/aBwaxX7ipeurOVoQXNC2Kl?node-id=76591-3962) / [NPS Survey Master](https://www.figma.com/design/aBwaxX7ipeurOVoQXNC2Kl?node-id=76591-3748). Put it in a BottomSheet.

**5 December 2026 ([⭐️ Rating & CSAT › Customer Feedback Bottom Sheet](https://www.figma.com/design/aBwaxX7ipeurOVoQXNC2Kl/?node-id=76404-3106)):** the sheet changed: the comment comes first («كيف كانت تجربتك في %s؟» over a Text Area with the 0/500 counter), then «ما مدى رضاك على %s؟» with the **five faces** (no stars), Primary MD «شارك تقييمك» and Ghost «ذكرني لاحقًا». Coded as `scale="sheet"`; `scale="stars"` is the earlier sheet and is kept for screens already built.

**Read 16 November 2026:** padding 26 / 8 / 48, gap 20. Header: 72 circle on `alerts-surface-gold` with the service icon (Rawdah by default), optional emoji (👍🏻, 37), title `headline-1-light`, subtitle `body-2-light` `text-content`. CSAT block: radius 14, padding 18, gap 12, the step chip («1 من 3»), the question `headline-2-light`, FeedbackEmojis. NPS block: NpsScale. After Very dissatisfied or Dissatisfied: «ما سبب عدم رضاك؟» with reason cards (white, radius 18, 1 px Pearl line, soft shadow, `body-2-regular`, MD checkbox at the end) and the comments text area. Actions: Primary MD, disabled until a level is picked («قيّم الخدمة»), then «التالي», or «شارك تقييمك» after Very satisfied; Ghost MD «ذكرني لاحقًا».

**17 November 2026 · `scale="stars"`:** [Customer Feedback Bottom Sheet](https://www.figma.com/design/aBwaxX7ipeurOVoQXNC2Kl?node-id=76404-3106): the gold circle with the service glyph (`package-open` for an order), «شارك تجربتك» `headline-1-light`, the question «ما مدى رضاك عن …؟» `headline-2-light` over the 24 star input (each star a 48 target), the comments box, Primary MD «شارك تقييمك» (disabled until a star) and Ghost MD. Figma puts the comments box above the question and asks «رضاك على»; code asks first, with «رضاك عن» (Q-D35, F83).

## Props

| Prop | Type | Notes |
|---|---|---|
| `scale` | `'emoji' \| 'sheet' \| 'stars'` | sheet = the Customer Feedback Bottom Sheet as of 2 Dec 2026 (comment, then the faces).  stars = Customer Feedback Bottom Sheet: a 1–5 star input; `onChange` gets 1–5 |
| `service` | `string` | Name in the title «قيّم تجربتك مع …» |
| `title` | `string` | Overrides the title |
| `subtitle` | `string` | Default «يساعدنا تقييمك على تحسين خدماتنا.» |
| `icon` | `boolean` | Figma Icon. Default true |
| `iconName` | `string` | Default `rawdah` |
| `emoji` | `string \| false` | Figma Emoji. Default 👍🏻 |
| `csat` | `boolean` | Figma Product Satisfaction. Default true |
| `step` | `[number, number]` | Current and total questions, shown as «1 من 3» |
| `question` | `string` | Default «هل أنت راضٍ عن الخدمة؟» |
| `labels` | `string[]` | Five level names |
| `value` | `number` | 0–4. Controlled when `onChange` is passed |
| `onChange` | `(value: number) => void` | |
| `nps` | `boolean` | Figma Recomendation. Default false |
| `npsQuestion` | `string` | |
| `npsFrom` | `0 \| 1` | See NpsScale |
| `npsValue` | `number` | |
| `onNps` | `(value: number) => void` | |
| `reasons` | `string[]` | Shown after a low score (0 or 1) |
| `reasonsTitle` | `string` | Default «ما سبب عدم رضاك؟» |
| `selectedReasons` | `number[]` | |
| `onReasons` | `(indexes: number[]) => void` | |
| `textArea` | `boolean` | Figma Text Area. Default: shown after a low score only |
| `textLabel` | `string` | Default «ملاحظاتك» |
| `textPlaceholder` | `string` | Default «اكتب هنا…» |
| `counter` | `string` | The text area's counter. Default «0/500» |
| `text` | `string` | |
| `rateLabel` | `string` | Primary before a pick. Default «قيّم الخدمة» |
| `nextLabel` | `string` | Default «التالي» |
| `shareLabel` | `string` | After Very satisfied. Default «شارك تقييمك» |
| `onSubmit` | `() => void` | |
| `later` | `boolean` | Ghost button. Default true |
| `laterLabel` | `string` | Default «ذكرني لاحقًا» |
| `onLater` | `() => void` | |

## Use

- Trigger after a stable outcome (Moment CSAT in the KPI framework), with sampling and a cooldown; never during anxiety peaks.
- Keep reasons specific to the service and short (5 to 7). End with «أسباب أخرى».
- Count a submission as a meaningful action only when a level is picked.

## Don't

- Do not block the user: «ذكرني لاحقًا» must always close the sheet.
- Do not show NPS and CSAT for the same moment more than once per journey.

## You provide

The service name and icon, the questions, the reasons and the handlers. Colour, type, radius and spacing come from the tokens.


---

# DateRange

A from–to date pair in one card.

**Figma source:** 🪁 Booking Experience › 🏖️ Tickets and Reservation › From To / Duration (Status Default / Dissabled / Active) on _Master Date From To. Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**5 December 2026:** the 🏖️ Travel file is now [🪁 Booking Experience](https://www.figma.com/design/ozi4A2gUbVXbzbUJ3MF4uU/?node-id=70393-17066) (same file, renamed); its parts live on the 🏖️ Tickets and Reservation page. No change to this component.

**18 November 2026 (review comments of 17 Nov):** «من / 23 Jun / 2025» line up on the start side next to the calendar icon and «إلى / 22 Jun / 2025» on the end side, in the Default, Disabled and Active states (the FromTo fix).

**17 November 2026:** the FromTo card with calendar-download-02 / calendar-upload-02 icons, day in Headline 2 Light and the year in Body 2 Light at 70%; the middle is a black «إلى» pill (54 × 48) at 40% by default, 100% when active, 20% when disabled (fields 40%).

## Props

| Prop | Type | Notes |
|---|---|---|
| `status` | `'default' \| 'active' \| 'disabled'` |  |
| `from, to` | `{label, value, sub}` |  |
| `joiner` | `string` | Default «إلى» |
| `onPick` | `fn` |  |

## Use

- Show the year under the day.

## Don't

- Do not use for a single date; use DayPicker.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# DayList

A scrolling row of days: DayTabs with a month label where the month changes, and an optional calendar tile.

**Figma source:** 🪁 Booking Experience › 📅 Date & Time › List of Dates. Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**5 December 2026 (new, from [🪁 Booking Experience › 📅 Date & Time › List of Dates](https://www.figma.com/design/ozi4A2gUbVXbzbUJ3MF4uU/?node-id=72212-11345)):** 402 wide, padding 0 / 18, gap 8. Day Tab Selection instances in a horizontal scroll; where the month changes, a 22 wide label (Notes 1 Regular, `text-note`) between two 9 high Ivory rules; at the start, a 64 «التاريخ» tile (Ivory, Pearl line, radius 14, `calendar-04` 18 over Notes 2 Light) that opens the full calendar. Figma fades the far end with a white gradient and a layer blur; the code scrolls instead.

## Props

| Prop | Type | Notes |
|---|---|---|
| `days` | `(DayTabProps \| { monthLabel: string })[]` | Days in order; an item with `monthLabel` draws the month label |
| `onSelect` | `(index) => void` | Called with the tapped day's index |
| `onCalendar` | `fn` | Shows the «التاريخ» tile; it opens the full calendar sheet |
| `calendarLabel` | `string` | Default «التاريخ» |
| `ariaLabel` | `string` | Names the group |
| `label` | `string` | Older name for `ariaLabel` |

## Use

- Today first, at the start side; mark today and tomorrow with the chip.
- Use the calendar tile when the bookable window is longer than the row.

## Don't

- Do not hide days that cannot be booked; show them as `unavailable`.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# DayPicker

A calendar day cell with availability dot.

**Figma source:** 🪁 Booking Experience › 📅 Date & Time › Day Picker (State × Indicator × Moon), Date Picker (Calendar, Year, Month), Availability Status. Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**5 December 2026:** the source is now [🪁 Booking Experience › 📅 Date & Time › Day Picker](https://www.figma.com/design/ozi4A2gUbVXbzbUJ3MF4uU/?node-id=72212-11417); 📅 Date & Time is a deprecated backup. Compared with the backup set by set: Day Picker and Availability Status are unchanged, so the cell is unchanged.

**19 November 2026 (rebuilt from [📅 Date & Time › Day Picker](https://www.figma.com/design/A7Jna80Khqc6WMQicRfLwU/?node-id=74392-1944)):** 40 × 40, radius 14. The moon mark sits at the top (`icon`, `iconName`, default `moon-02`), the day in Body 2 under it and the availability dot under the day: available (green), filling (orange), almost full and full (red), not available (grey). Today is Ivory, the selected day Ink with white text. Figma draws the cell 40 × 48 (known issue).

## Props

| Prop | Type | Notes |
|---|---|---|
| `day` | `string` |  |
| `state` | `'unselected' \| 'current' \| 'selected' \| 'disabled'` |  |
| `availability` | `'available' \| 'filling' \| 'almost' \| 'full' \| 'none'` | Dot colour; always add a legend. Figma's names `filling-up`, `almost-full` and `not-available` also work |
| `ariaLabel` | `string` |  |
| `icon` | `boolean` | `false` hides the moon mark at the top |
| `iconName` | `string` | The mark's DL icon, default `moon-02` |

## Use

- Show Hijri alongside Gregorian where the task is religious.

## Don't

- Do not rely on the dot colour alone; add a legend or label.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# DayTab

A horizontal day selector tile.

**Figma source:** 🪁 Booking Experience › 📅 Date & Time › Day Tab Selection (Selected, Available, Unavailable) on _Day Master, List of Dates (coded as `DayList`). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**5 December 2026 (rebuilt from [🪁 Booking Experience › 📅 Date & Time › Day Tab Selection](https://www.figma.com/design/ozi4A2gUbVXbzbUJ3MF4uU/?node-id=72212-11368); 📅 Date & Time is a deprecated backup):** 80 wide, padding 12 / 26 / 8, gap 4, radius 14. The availability bar is gone. Weekday Notes 2 Light over the date Headline 1 Light (Regular when selected), and an optional month line in Notes 1 Light (`month`, the master's third row). Available is Ivory with no line (was white); Selected is shade 6 with a 1 Longing line (was 1.5) and `text-link`, with the Gold solid XS today chip; Unavailable is white with a 1 Ivory line (was Ivory with a Pearl line), 70 high, its text at 60% in `text-note`. A today chip on a day that is not selected is White XS with a soft shadow. Figma draws Unavailable with corners 16 / 14 / 16 / 16; the code copies them (known issue).

**15 November 2026, evening (read from 📅 Date & Time, published):** weekday (12, `text-subtle`) over the date (24), a 14 corner icon (moon-01; `unavailable` when unavailable) and an 8 × 4 availability bar (`availability`: available green, filling-up orange, almost-full red, not-available grey). Available is white with no line; Selected is shade 6 with a 1.5 Longing line and `text-link`; Unavailable Ivory with a Pearl line and `text-note`. Radius 14. The today chip (Gold solid XS) sits on the top edge.

## Props

| Prop | Type | Notes |
|---|---|---|
| `status` | `'available' \| 'unavailable' \| 'selected'` |  |
| `date` | `string` |  |
| `weekday` | `string` |  |
| `today` | `string` | Chip label: Gold solid when selected, White otherwise |
| `availability` | `'available' \| 'filling-up' \| 'almost-full' \| 'not-available'` | No longer drawn (5 Dec 2026: Figma removed the bar); say it with `availabilityLabel` |
| `month` | `string` | The month line under the date (the master's third row) |
| `icon` | `boolean` | `false` hides the corner icon (List of Dates draws days without it) |
| `iconName` | `string` | Corner icon |
| `availabilityLabel` | `string` | Spoken availability |
| `onClick` | `() => void` | Called when the day is tapped; DayList passes its own |

## Use

- Scroll horizontally; today first.

## Don't

- Do not hide unavailable days; show them disabled.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# DetailsListItem

A label–value row for booking details, zebra-striped.

**7 December 2026 (Figma re-read):** 36 high, padding 8 / 18, radius 22; the striped row is `surface-01-white` (was Ivory, radius 8, padding 8 / 12); label and value are `body-2-light` in `text-heading`, the value aligned to the end; a 20 icon can sit at each end (`iconName`, `trailingIconName`).

**Figma source:** 🪁 Booking Experience › 🏖️ Tickets and Reservation › Details List Item (Icon × Availability × Value × Odd/Even), Description Master. Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**5 December 2026:** the 🏖️ Travel file is now [🪁 Booking Experience](https://www.figma.com/design/ozi4A2gUbVXbzbUJ3MF4uU/?node-id=70393-17066) (same file, renamed); its parts live on the 🏖️ Tickets and Reservation page. No change to this component.

## Props

| Prop | Type | Notes |
|---|---|---|
| `label` | `string` |  |
| `value` | `string` |  |
| `iconName` | `string` |  |
| `trailingIconName` | `string` | 20 icon after the value (Figma: `checkmark-circle-02`) |
| `odd` | `boolean` | White fill; use on a grey or Ivory surface |

## Use

- Keep labels to one or two words.

## Don't

- Do not put actions in detail rows.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# Device

The iPhone frame every Nusuk prototype and mockup sits in: 402 × 874 (iPhone 16 Pro), the screen corners at `radius-ios` (54), the status bar at **02:22** with the battery percentage, the Dynamic Island and the home indicator. New in the DL on 27 November 2026.

**Rule:** the DL Advisor, 18 November 2026: every experience the DL replicates or builds includes the `_Status Bar` and is shown in an iPhone mockup (DESIGN.md › M13 › Prototypes). This component is that mockup, so no prototype hand-builds a phone, a status bar or an island again (a hand-built bar put the island off centre in right-to-left).

**Figma source:** [🧭 Navigation › `_Status Bar`](https://www.figma.com/design/7qHX6LqdotAU59Jr5UIsfw/) (Color Black, White) and Bars/Home Indicator. Figma boards carry no device mockup: a Figma screen is the 402 × 874 auto layout itself (M13 › Figma boards). The frame is for code prototypes, decks and handoff pages.

## Anatomy

| Part | Spec |
|---|---|
| Frame | 12 bezel in Ink `#070808`, outer corner 66, a 2 px inner rim |
| Screen | 402 × 874, corners `radius-ios` (54), `surface-screen-bk`; the content scrolls inside it with no visible scrollbar |
| Status bar | the DL `StatusBar`, 62 high, over the content: 02:22 (Western digits, left to right), signal, Wi-Fi and the battery with its percentage (default 100); white with `dark` |
| Dynamic Island | 125 × 37, black, centred 11 from the top, in every theme |
| Home indicator | 134 × 5 Ink bar, 8 from the bottom; white with `dark` |

A Toolbar or FeaturedHeader drawn with `statusBar` keeps its own status bar, and a TabBar or BottomNav keeps its own home indicator: the frame hides its layer when one is inside, so a screen never shows two. The Toolbar always keeps the 62 status-bar area above the bar either way.

## Props

| Prop | Type | Notes |
|---|---|---|
| `children` | node | The screen: Toolbar, content, TabBar |
| `dark` | `boolean` | White status bar and home indicator, for dark or photo screens |
| `time` | `string` | Default `02:22`; keep it |
| `battery` | `number` | Battery percentage, default 100 |
| `statusBar` / `homeIndicator` | `boolean` | `false` hides the layer |
| `bezel` | `boolean` | `false` draws the screen only (for a handoff page that already frames it) |
| `width` / `height` | `number` | Default 402 × 874 |
| `dir` / `lang` | | Set `rtl` / `ar` for Arabic screens |
| `label` | `string` | Names the frame for screen readers (`role="group"`) |
| `className` / `style` | | Passed to the frame |

## Use

- Wrap every prototype screen in `Device`, in Arabic and right to left unless the brief says English.
- Put the Toolbar first: its 62 safe area sits under the status bar.
- Keep native iOS transitions inside the screen (M13 › Native motion).

## Don't

- Do not draw a second status bar or island by hand.
- Do not change the time: 02:22 is the DL's prototype time.
- Do not use the frame in native apps: they use the system status bar.

## iOS and Android

Not built in the apps: the system draws the status bar, island and home indicator. Keep content inside the safe areas (`safeAreaInset`, `WindowInsets.systemBars`).


---

# DirectionSheet

A bottom sheet that asks the person to choose a direction: restore an account, pick an option, filter.

**Figma source:** 🧭 Navigation › Direction Sheet (Options: Restore, Login Sheet, 2 Options, Details, Session timeout, Filter).

**24 November 2026:** re-read, no change to the sheet. The card now shows all four Options as Figma composes them: Restore (Option Cards LR Icon with Action), 2 Options (two Select Cards in a `.pair` row, Primary MD and Ghost MD), Details (Option Cards with Icon) and Filter (Dropdown item, Radio).

**15 November 2026, evening:** Options are Restore, 2 Options, Details and Filter; Login Sheet and Session timeout are removed (N4 closed).

## Props

| Prop | Type | Notes |
|---|---|---|
| `icon` | `string` | 68px circle, 38 icon |
| `tone` | `'success' \| 'info' \| 'warning' \| 'error' \| 'brand'` | Icon circle colour |
| `title` | `string` | `headline-1-regular` |
| `subtitle` | `string` | `body-2-light` |
| `children` | `node` | Options: DropdownItem rows (Figma), or OptionCard and SelectCard |
| `primary, secondary` | `string` | Primary MD and Ghost MD |

## Use

- Read 14 November 2026: content padding 32 above, 26 at the sides, 48 below, gap 26; options run without gaps, 4 above and below, as Dropdown item rows (Text Only, Radio). The sheet is Bottom Sheet BG: corners 42 at the top and 54 (`radius-ios`) at the bottom, `glass-full`.

## Don't

- Do not stack more than eight options; use a full-screen list.

## Known issues

- Login Sheet and Session timeout are at 10% opacity in Figma, which reads as deprecated (N4).

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# DropdownItem

One row in a selection list or sheet: icon, flag, avatar or text, with radio, toggle, checkbox or download selector.

**Figma source:** ⬇️ Dropdown list › Dropdown item (Type × Selector), List Screen. Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**5 December 2026 ([⬇️ Dropdown list › Dropdown item](https://www.figma.com/design/wLDgE56pPpJnaZ3eZOjHco/?node-id=76393-75643), 16 variants):** Selector Download now shows `play` next to `download-04` (24 each, 18 apart). The 26 November List Screen (Default, Language, Nationality, Empty State) is a screen built from these rows; compose it with a Toolbar (Modal / Search), DropdownItem rows and TabBar Actions.

## Props

| Prop | Type | Notes |
|---|---|---|
| `type` | `'text' \| 'icon' \| 'flag' \| 'avatar'` |  |
| `selector` | `'radio' \| 'toggle' \| 'checkbox' \| 'download'` |  |
| `title` | `string` |  |
| `subtitle` | `string` |  |
| `checked` | `boolean` | Radio and Checkbox show a 24 px solid check in `icons-longing` when true; the row itself takes `role="radio"` or `"checkbox"` |
| `iconName` | `string` | Type `icon`, 20 px; default `location-01` |
| `src`, `initials` | `string` | Type `avatar`: Avatar SM (42) |
| `downloadLabel` | `string` | Selector `download`: the button's name |
| `onPlay, playLabel` | `fn, string` | Selector `download`: the play button (5 Dec 2026) |
| `ariaLabel` | `string` | The selector is named by `title`; override it here |
| `onChange` | `(checked) => void` | Radio: `true`; Checkbox and Toggle: the new value; Download: on press |
| `flag` | `string` |  |

## Figma (read 14 November 2026)

`_Dropdown item list/On`: padding 12 above and below, none at the sides, gap 18, a 1 px `surface-03-pearl` line under. Title `body-2-regular` in `text-heading`, details `notes-2-light` in `text-content`, 4 apart. Selectors: Radio `checkmark-circle-02` Solid (`checkmark-circle-02-solid` in code since 14 November, night) and Checkbox `checkmark-square-02` (solid, 24, `icons-longing`), Toggle the MD Switch (42 × 21), Download `download-04` (24, `icons-black`). Lead: icon 20, flag 20 × 15, avatar SM 42. Rows are 61 tall, 66 with an avatar.

Figma draws only the chosen state of Radio and Checkbox, and Longing on white is 1.9:1, under the 3:1 a state needs (WCAG 1.4.11). Until the design team answers (questions list Q-D04), an unchosen row shows an empty 24 px slot.

## Use

- Lists of nationalities and languages use the List Screen with search on top.

## Don't

- Do not use emoji flags; use the flag assets.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# EmptyState

What to show when there is nothing yet, and the one action that fixes it. Full page, or a card in a list.

**Figma source:** [‼️ Status Handlers › Empty Status](https://www.figma.com/design/9yOrGPTn04ZTx3uiDZ5d9o?node-id=68392-32096) (Type Visual, Icon × Location Full Page, List) on [`_Empty Status Master`](https://www.figma.com/design/9yOrGPTn04ZTx3uiDZ5d9o?node-id=68392-32105) (booleans Secondary CTA, Show Icon, Show Illustration). General Bottom Sheet's No internet and Full Screen Error are this card, full page, inside a screen. Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**17 November 2026: rebuilt to Figma.** Full page: the title is `headline-1-regular` and the description `body-2-light` in `text-content`, with Primary MD over Ghost MD. New: `location="list"` (the card), `secondary`, the glyph 38 in a 68 circle and the artwork sizes.

## Figma

- Full page: padding 48 18, gap 26, centred: a 68 circle (padding 8) in `alerts-surface-default` with a 38 `alert-01`, or the artwork 130 × 152; the title; the description 12 below; Primary MD, Ghost MD 4 below.
- List: a white card, radius 22, padding 26 18, Shadow/XS as drawn: the 24 glyph (or the artwork, 84 × 98) at the start, 18 from the text; the title `headline-2-regular`, the description `notes-1-light` in `text-subtle` 4 below; Primary SM and Ghost SM, 18 apart, 18 under the text.

## Props

| Prop | Type | Notes |
|---|---|---|
| `type` | `'icon' \| 'visual'` | Visual shows the artwork |
| `location` | `'page' \| 'list'` | Default `page` |
| `iconName` | `string` | Default `alert-01` |
| `icon` | `boolean` | Show Icon. Default true |
| `image` | `string` | The artwork from Visual Assets (Show Illustration) |
| `title` | `string` |  |
| `titleTag` | `'h2' \| 'h3'` | Default `h2` |
| `body` | `string` |  |
| `action`, `onAction` | `string`, `() => void` | Primary CTA |
| `secondary`, `onSecondary` | `string`, `() => void` | Secondary CTA (Ghost) |

## Use

- Say what will appear here and how to get it.
- No internet: «لا يوجد اتصال بالإنترنت», «فضلًا تحقق من اتصالك وحاول مجددًا», Primary «حاول مرة أخرى», with `iconName="no-internet"`.

## Don't

- Do not blame the person ("You have no bookings!").

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# FaceTile

A coloured tile with a cut-out portrait (reciters, scholars, guides). Group stacks a second tile behind.

**Figma source:** Faces (Group Off, On) in 🃏 Cards › Media Cards (`mg7egvNbr2ciMP04Ig2XDl`). Read 9 November 2026; preview photos 17 November 2026.

**17 November 2026:** the preview uses the cut-out portrait from the Figma Faces component (transparent PNG, Imagery › faces-portrait.png) instead of the placeholder glyph.

## Props

| Prop | Type | Notes |
|---|---|---|
| `backColor` | `QuranColor` |  |
| `backImage` | `string` |  |
| `color` | `QuranColor` |  |
| `group` | `boolean` |  |
| `image` | `string` |  |
| `label` | `string` |  |
| `size` | `number` |  |

## Anatomy

- Front tile 90% of the size, top right, radius 12%; colour from the Quran palette with a white glow; shadow −6, 10, 40, −6 Ink 10%
- Back tile 92%, bottom left, Glass/Full
- Portrait anchored to the bottom, 7% top inset

## Logic

- Emotional / Spiritual realm: a recognisable voice or teacher invites listening.
- Use real, rights-cleared portraits only; never AI-generated faces of real scholars.

## Don't

- Do not put text over the face.
- Do not use more than two colours in one row.

## Native

The code ships no portraits (they are content with usage rights). Pass `image`.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# FeatureBox

One amenity as a round icon with a label.

**Figma source:** 🪁 Booking Experience › 🏖️ Tickets and Reservation › Feature Box. Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**5 December 2026:** the 🏖️ Travel file is now [🪁 Booking Experience](https://www.figma.com/design/ozi4A2gUbVXbzbUJ3MF4uU/?node-id=70393-17066) (same file, renamed); its parts live on the 🏖️ Tickets and Reservation page. No change to this component.

**18 November 2026:** the default label is Arabic («تكييف»).

**17 November 2026:** a 54 white circle with Shadow/XS and a 24 icon (smart-ac), the label in Notes 1 below, gap 8.

## Props

| Prop | Type | Notes |
|---|---|---|
| `iconName` | `string` |  |
| `label` | `string` |  |

## Use

- Use in rows of amenities.

## Don't

- Do not put more than two words in the label.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# FeaturedAirport

A quick-pick airport tile for the holy cities.

**Figma source:** 🪁 Booking Experience › 🏖️ Tickets and Reservation › featured airport (Selected Off / On). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**5 December 2026:** the 🏖️ Travel file is now [🪁 Booking Experience](https://www.figma.com/design/ozi4A2gUbVXbzbUJ3MF4uU/?node-id=70393-17066) (same file, renamed); its parts live on the 🏖️ Tickets and Reservation page. No change to this component.

**18 November 2026:** the default city is Arabic («مكة المكرمة»), so an unconfigured instance reads right to left.

**17 November 2026:** 127 wide, padding 18, gap 12, radius 18, white → White Shine, Shadow/XS; a 38 gold Haramain mark, the city (Body 1) and code (Notes 2) with airplane-landing-01 (16). Selected: Shade 6 with a 1.5 Longing line.

## Props

| Prop | Type | Notes |
|---|---|---|
| `city, code` | `string` |  |
| `selected` | `boolean` |  |
| `iconName` | `string` | Default hajj-service-solid |
| `onClick` | `fn` |  |

## Use

- Use for Makkah and Madinah shortcuts.

## Don't

- Do not show more than four in a row.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# FeaturedHeader

The top of a destination landing: photo, search bar, title and four quick actions.

**Figma source:** 🏠 Landing Experience V2 › CMS (`9qmiMkJqcEMFY8vbxhcP6r`) › Rawdah Landing › Toolbar (Featured BG, Navbar Inner Page, Featured Actions). Read 9 November 2026.

**17 November 2026:** the back, search and support buttons are GlassBG `control` glass (OS shadows + Glass Effect with the sheen), as the Rawdah Landing toolbar instances are. The search pill lost its private white 75% → 22% gradient.

## Props

| Prop | Type | Notes |
|---|---|---|
| `actions` | `CategoryTileProps[]` |  |
| `backLabel` | `string` |  |
| `image` | `string` |  |
| `onBack` | `() => void` |  |
| `onSearch` | `() => void` |  |
| `onSupport` | `() => void` |  |
| `searchLabel` | `string` |  |
| `statusBar` | `boolean` |  |
| `supportLabel` | `string` |  |
| `title` | `string` |  |
| `actionsLabel` | `string` | Names the actions row for screen readers (default: the title) |

## Anatomy

- 402 × 420; photo 402 × 402 fading into Screen BK
- Bar at y 72: glass round buttons 52 × 42 (back, support) and a glass search pill 42 high
- Title `headline-1-regular` with a white glow at y ≈ 186
- Featured Actions at y 286: four CategoryTile SM 88 × 100, gap 4, side padding 20

## Logic

- Spiritual / Emotional: the place itself.
- Quick actions are the top four of the current stage hub (phase-scoped, DESIGN.md › M9S P2), not the most used services of all time. A booking action is withheld for Dependents and Organised groups.
- Data: one CMS section = `{ pattern, title, tag?, actionLabel?, items[] }` (see Page).

## Don't

- Do not restyle the cards inside; configure them.
- Do not nest a pattern inside another pattern.

## Native

iOS: a `Section` in a `ScrollView`/`List` with a horizontal `ScrollView` + `LazyHStack` for rows. Android: a `LazyColumn` item with a `LazyRow` (contentPadding 8 dp, spacedBy 8 dp). Rows snap to items.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# FeedbackEmojis

Five-level satisfaction scale for a Moment CSAT question.

**Figma source:** [⭐️ Rating & CSAT › Customer Feedback Emojis](https://www.figma.com/design/aBwaxX7ipeurOVoQXNC2Kl?node-id=76392-4837) (Type × Active, 10) on [Smiles](https://www.figma.com/design/aBwaxX7ipeurOVoQXNC2Kl?node-id=76645-2305) (Face: Awful, Bad, Okay, Good, Great). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**16 November 2026 (rebuilt from Figma):** each level is a 59 circle in the Quran palette with the Smiles mouth in the paired shade: Very dissatisfied `quran-crimson` / `quran-crimson-shade`, Dissatisfied `quran-crimson-shade` / `quran-crimson`, Neutral `quran-saffron-shade` / `quran-saffron`, Satisfied `quran-mint` / `quran-emerald`, Very satisfied `quran-emerald` / `quran-emerald-shade`. After a pick the other four drop to 40% and the picked one shows its name under it (`notes-1-regular`, `text-heading`). The scale runs from Very dissatisfied on the left to Very satisfied on the right in both languages, as Figma draws it. The old Ivory tiles with line faces are gone.

## Props

| Prop | Type | Notes |
|---|---|---|
| `value` | `number` | 0–4 (0 = very dissatisfied). Controlled when `onChange` is passed |
| `onChange` | `(value: number) => void` | |
| `label` | `string` | The question; names the radio group |
| `labels` | `string[]` | Five level names. Default «غير راضٍ تمامًا»، «غير راضٍ»، «محايد»، «راضٍ»، «راضٍ تمامًا» |
| `showLabel` | `boolean` | Name under the picked face. Default true |
| `size` | `number` | Circle size in px. Default 59 (65 in the standalone set) |

## Use

- Ask after a stable outcome (booking confirmed, visit completed, issue resolved). One ask per journey phase.
- Pair with `CustomerFeedback` for the full sheet.

## Don't

- Never ask during anxiety peaks or about worship itself; ask about the service.
- Do not colour-code without the level names: the name under the picked face carries the meaning for people who cannot tell the colours apart.

## You provide

The question and, if needed, the level names. Colour, type, radius and spacing come from the tokens and are not props.


---

# FileUploader

Upload a document: an empty field with the upload button, a loading field, the uploaded file with view and delete, and a view-only file.

**Figma source:** [⌨️ Inputs › File Uploader](https://www.figma.com/design/DATayAnynnSQqdJQLAi7DR) (Type × Status, 8 variants on `_Uploader_Master`), Multiple File Uploader, File Uploader Sheet. Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**16 November 2026 (read from Figma):** the field is 78 high, radius 18 (`radius-md`), padding 20 / 18, `inputs-surface-default` with a 1 px `surface-03-pearl` line (was a dashed Mist line, radius 12). The label is 16 (`body-2-regular`), the file-types line is a Hint under the field. The actions are Secondary XS icon buttons: `upload-04` (new icon), `view`, and `delete-03` in the Fate colour. Loading shows «جاري رفع الملفات» with the `loading-03` spinner. New `status`: **Error** turns the label, line and text to the error colours and adds an Error hint; **Disabled** uses `inputs-surface-disabled`, a Mist line and `inputs-text-disabled`, and hides delete. Defaults are Arabic. Figma spells the values `Defualt` and `Dissabled`; code accepts both spellings.

## Props

| Prop | Type | Notes |
|---|---|---|
| `type` | `'default' \| 'loading' \| 'uploaded' \| 'view'` | Figma Type |
| `status` | `'default' \| 'error' \| 'disabled'` | Figma Status (16 Nov 2026) |
| `label` | `string` | Above the field |
| `placeholder` | `string` | Default «رفع الملف» |
| `loadingLabel` | `string` | Default «جاري رفع الملفات» |
| `fileName` | `string` | `uploaded`, `view` |
| `fileSize` | `string` | Kept left to right («200.3 KB») |
| `progress` | `number` | 0–100, read out on the spinner |
| `hint` | `string \| false` | File types and size. `false` hides it |
| `hintText` | `string` | Alias of `hint` |
| `error` | `string` | Error hint when `status="error"` |
| `errorText` | `string` | Alias of `error` |
| `viewLabel` | `string` | Accessible name of the view button. Default «عرض الملف» |
| `removeLabel` | `string` | Accessible name of the delete button. Default «حذف الملف» |
| `onUpload` | `() => void` | |
| `onView` | `() => void` | |
| `onRemove` | `() => void` | |

## Use

- State the accepted formats and size before upload (the Hint).
- Show the loading state for anything over a second.
- Write the error as what to do next («ارفع ملفًا بصيغة PDF أو JPEG»).

## Don't

- Do not hide delete once a file is uploaded; only Disabled and View have no delete.
- Do not use red without the Error hint text.

## You provide

The content (labels, values, file names) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# FlightTicket

A flight option as a two-part ticket: route and times, a notched dashed tear line, then airline and price.

**Figma source:** 🪁 Booking Experience › 🏖️ Tickets and Reservation › _Master_Flight Ticket and Flight Ticket (Selected Off / On / Skeleton × Version Full / Mini), Ribbon/On. Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**5 December 2026 (re-read from [🪁 Booking Experience › 🏖️ Tickets and Reservation › Flight Ticket](https://www.figma.com/design/ozi4A2gUbVXbzbUJ3MF4uU/?node-id=70393-18670); the file was 🏖️ Travel):** Selected is flat shade 6 on the top, the tear line and the bottom, with the Longing line (was a shade 4 gradient). Nothing else changed.

**17 November 2026, rebuilt from the Travel file:** 386 wide. Top: padding 26/20/4, radius 18 18 0 0, white rising from `rgba(255,255,255,.3)`, Glass/Top. Departure country (Notes 1), time (20 Light) and code (Notes 1 Light) on the start side, arrival on the end side; between them a 94 column with the duration, a dashed arc with the airplane-02 pill (Ivory, 3 white ring) and «رحلة مباشرة»; under it Default XS chips. Then a 28 tear line: transparent semicircle notches at both edges and a 6/6 dashed Pearl rule. Bottom: airline logos (28 circles overlapping 7.6), airline and «تدار بواسطة» on the start side; seats (warning), riyal 20 + price (20) and «لكل مسافر» on the end side; Glass/Bottom. Selected: Shade 4 gradient, Longing line that follows the notches. Skeleton: Ivory bars in the same layout. Mini: the top part alone, bottom corners 22. Ribbon: «الارخص» on the start corner, 7 above the card.

**7 December 2026 (Figma re-read):** tighter ticket in 🪁 Booking Experience. Full: 233 high (was 266): top panel padding 18 / 18 / 0, gap 12; bottom panel 4 / 18 / 18; radius 18. Mini: 140 high (padding 18 / 18 / 26). The plane pill is 42 × 27.6. Selected draws a 1.5 stroke. The ribbon sits 13 above the top edge and is #288A42. Skeleton keeps the older, larger frame (269 high, padding 26 / 20, radius 22), as Figma does.

## Props

| Prop | Type | Notes |
|---|---|---|
| `selected` | `boolean \| 'skeleton'` |  |
| `mini` | `boolean` | Version Mini |
| `version` | `'full' \| 'mini'` | Same as `mini`; Figma's Version property |
| `from, to` | `{country, time, code}` | Strings still work as codes |
| `fromTime, toTime` | `string` | The times when `from` and `to` are plain codes |
| `duration, stops` | `string` |  |
| `tags` | `string[]` | Default XS chips |
| `ribbon` | `string` | Ribbon/On |
| `airline, operatedBy` | `string` |  |
| `logos` | `{tone, src}[]` | tone: saudia, flynas, egyptair |
| `logosImage` | `string` | One image for the logo group (the preview uses the Figma group) |
| `seats, price, per` | `string` |  |
| `ariaLabel` | `string` | Names the ticket for screen readers |
| `logosAlt` | `string` | Alt text of `logosImage` |

## Use

- Routes read from the start side; times and codes stay left-to-right.
- Show the ribbon only when it is true for the current results.

## Don't

- Do not use the ribbon for paid placement.
- Do not invent seat counts.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# FromTo

Departure and arrival pickers with the trip-type tabs and a swap button.

**Figma source:** 🪁 Booking Experience › 🏖️ Tickets and Reservation › From To / Destination (Status Default / Active) on _Master From To. Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**5 December 2026:** the 🏖️ Travel file is now [🪁 Booking Experience](https://www.figma.com/design/ozi4A2gUbVXbzbUJ3MF4uU/?node-id=70393-17066) (same file, renamed); its parts live on the 🏖️ Tickets and Reservation page. No change to this component.

**18 November 2026 (review comments of 17 Nov):** every line in a field lines up on that field's own edge: the start side for the departure field, the end side for the arrival field. Latin values («LCY», «23 Jun», «2025») sit under their Arabic label instead of drifting to the far side.

**17 November 2026:** tabs are three 38-high pills (Ink selected, white otherwise, Body 2). The card is white, radius 18, padding 26/20, gap 12, Glass/Full. Each field: a 24 icon (airplane-take-off-02 / airplane-landing-02), label Body 2 Light at 70%, value Headline 2 Light `text-subtle`, city Body 2 Light. The swap button is a black 54 × 48 pill with arrow-data-transfer-horizontal (26), at 40% until both ends are set (`active`).

## Props

| Prop | Type | Notes |
|---|---|---|
| `tabs` | `string[] \| false` |  |
| `tab, onTab` | `number, fn` |  |
| `from, to` | `{label, value, sub, iconName}` |  |
| `active` | `boolean` | Both ends chosen |
| `onSwap` | `fn` |  |
| `swapLabel` | `string` | Name of the swap button, default «تبديل المغادرة والوصول» |

## Use

- Keep the airport code as the value once chosen.

## Don't

- Do not hide the swap button; dim it.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# FullscreenSheet

A sheet that takes the whole screen: a toolbar to close or go back, the content, and the action bar.

**Figma source:** ⬆️ Modals & Sheets › Fullscreen Sheet With (X) and Fullscreen Sheet With (<). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**5 December 2026 (new, from [⬆️ Modals & Sheets](https://www.figma.com/design/amc1XbBjs5YtztnLxoKvh6/?node-id=68640-6552)):** 402 × 874 on Surface/Screen BK. With (X): Toolbar Modal / Default (the title at the start, `cancel-01` at the end). With (<): Toolbar Secondary Pages / No Actions (back, then the title). The content slot, then Tab Bar › Actions (title, Primary LR, Ghost) at the bottom.

## Props

| Prop | Type | Notes |
|---|---|---|
| `close` | `'x' \| 'back'` | Default `x` |
| `title` | `string` | Toolbar title |
| `children` | `node` | The content |
| `barTitle, primary, secondary` | `string` | Tab Bar › Actions |
| `actions` | `boolean` | `false` hides the action bar |
| `barProps` | `TabBarProps` | Anything else for the bar |
| `statusBar` | `boolean` | Draws the status bar (default true) |
| `className` | `string` | Added to the sheet's class list |
| `type` | `'x' \| 'back'` | Older name for `close` |

## Use

- For a task that needs the full screen: a long form, a list to choose from, terms to read.

## Don't

- Do not stack a fullscreen sheet on another; close one first.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# Glass

The glass surface a component draws inside itself: one element with a Glass BG recipe already chosen. Use it when you build a floating control, a field on imagery or a tile that must look like the DL's own; use `GlassBG` when you need the full Figma variant (Mode × Dark × Glass) with its layer switches.

**Figma source:** [⚙️ Foundation › 🎨 Colors › Glass BG](https://www.figma.com/design/avzbRTP9CgpbbO8NgU5Ymo?node-id=65346-1296), as component instances use it (each recipe is a set of layers the instance keeps). The recipes and their layers are documented on the GlassBG card.

**19 November 2026 (the DL Advisor's comments on the design system page):** on a glass bar only the container is glass: the buttons and fields inside it draw no background of their own. A white-fill button on glass takes black text and icon, and every button follows its bar's dark mode.

**18 November 2026:** card written (the plugin health check found Glass had a preview but no card).

## Recipes

| `kind` | What it is | Used by |
|---|---|---|
| `control` | Shadows + Glass Effect with the white sheen; no fill | Icon buttons on imagery, the toolbar logo, Wallet, date and booking pills |
| `field` (default) | Shadows + Default Fill + Glass Effect | Search fields, Top Tabs, bottom-bar fields, the current tab pill |
| `bar` | Shadows + Glass Effect | The BottomNav bar |
| `flat` | Default Fill only, Glass Off | Secondary pages and tabs |
| `card` | Solid white + `Glass/Full` | Tiles on white (CategoryTile); it has no dark state |

## Props

| Prop | Type | Notes |
|---|---|---|
| `kind` | `'control' \| 'field' \| 'bar' \| 'flat' \| 'card'` | Default `field` |
| `dark` | `boolean` | Dark=On: the Darkmode toolbar and dark themes |
| `glass` | `boolean` | Default true (iOS). `false` is Glass=Off, Android's blur; `data-glass="off"` on an ancestor does the same |
| `as` | `string` | Element to render, default `div` |
| `attrs` | `object` | Extra attributes (role, aria-label, dir) |
| `className, style` | `string, object` | Size, radius and layout of the box; never its colour or blur |
| `children` | `node` | The content: an icon, a label, a field |

## Use

- Pick the recipe by what the element is, not by how much glass you want.
- Pass `glass={false}` (or set `data-glass="off"` once on the screen) for Android.
- Give a group or control its accessible name with `attrs`.

## Don't

- Do not add a background colour, border or extra blur: the recipe carries all of them.
- Do not use glass for running text or long content; it is for controls and tiles over content.
- Do not use `card` in dark themes expecting it to darken; it stays white by design.

## You provide

The size, radius and content. Fills, blur, rims and shadows come from the tokens (`glass-fill`, `glass-rim`, `shadow-os`, `glass-android`).


---

# GlassBG

The glass every floating control sits on: Figma's Glass BG with its 12 variants, plus the layer switches that components use. Toolbar, BottomNav, SearchBar, IconBlock, the tabs and the tiles draw their glass with the same engine (`.nk-glass`), so this card shows what they are made of.

**Figma source:** [⚙️ Foundation › 🎨 Colors › Glass BG](https://www.figma.com/design/avzbRTP9CgpbbO8NgU5Ymo?node-id=65346-1296) (Mode × Dark × Glass) on `_Glass BG Master` ([65640:511](https://www.figma.com/design/avzbRTP9CgpbbO8NgU5Ymo?node-id=65640-511)).

**Read 17 November 2026:** every layer, fill and effect of the 12 variants, and every Glass BG instance in 🧭 Navigation, 🎹 Tabs, 🃏 Cards, 🕹️ Buttons, 🏠 Landing Experience V2 and 🔎 Menu & Search, with the layers each one hides.

## Layers (bottom → top)

| Layer | Figma | Web |
|---|---|---|
| Shadows | `Shadows / Type=OS`, bound to the effect style `Shadow/OS` since 17 November 2026: drop −2 0 2, 2 0 2, 0 0 1 spread 0.5, #1A1C1F 5%; the layer carries a 1% fill (white, Ink when Dark, luminosity) only so Figma draws the shadows | `shadow-os`; native `NusukShadow.os` / `NusukShadow.Os` |
| Default Fill | radial from the top centre, radii 113.4% × 50%: white 10% → 50% (Dark: Ink 30% → 80% at 70%) | `glass-fill`, `glass-fill-dark` (raised at the top: refraction evens Figma's fill out) |
| Active Fill | Highlighted and Active only: gold under a layer blur | child layer `.nk-gl-af` |
| Glass Effect | GLASS (frost 6 = `Liquid Glass/Frost - Regular`, refraction 0.7, depth 30, dispersion 0.2, light 0.25) + linear-burn and linear-dodge inner shadows | `blur(3px)` + `glass-rim` / `glass-rim-dark` |
| Glass=Off | Glass Effect hidden; the master takes `Glass/Andriod Blur` (background blur 10 + inner 0 5 10 10 Ink 5%) | `glass-fill-off*`, `blur(5px)`, `glass-android` |

Figma blur radii are twice the CSS value: frost 6 → `blur(3px)`, background blur 10 → `blur(5px)`, layer blur 70 → `blur(35px)`.

## Variants

| Mode | Default Fill | Active Fill |
|---|---|---|
| `default` | radial white (Dark: Ink) | hidden |
| `highlighted` | radial white (Dark: Ink) | Glass On: radial clear → Longing with a progressive blur (Dark: Longing 70% → clear, blur 20, spills past the edge). Glass Off: white 40% (Dark: Ink 40%) + radial white → Longing (Dark: Ink → #67460E) |
| `active` | `Surface/Longing` (Dark + Glass Off: `Surface/Illumination`) | as Highlighted on Glass On; hidden on Glass Off |

## Recipes components use

Figma instances hide layers. The DL names each combination (`kind`):

| kind | Layers kept | Used by |
|---|---|---|
| `control` | Shadows + Glass Effect, its fill overridden with a sheen (white 50% at the bottom → clear); Default Fill hidden | IconBlock, the toolbar logo, Wallet, DatePill, BookingPill, FeaturedHeader buttons |
| `field` (default) | Shadows + Default Fill + Glass Effect | SearchBar, Top Tabs, bottom-bar fields (Primary/Small, Marketplace, Filters, Inner Pages), the standalone tab, the current tab pill |
| `bar` | Shadows + Glass Effect | BottomNav Primary bar |
| `flat` | Default Fill only, Glass Off: Ivory (Dark: Ink radial) | Secondary Pages / Tabs |
| `card` | solid white + `Glass/Full` | CategoryTile and every tile on white (same as `.nk-gsurf`) |

Dark=On (`dark`) is the Darkmode toolbar and dark themes. Glass=Off (`glass={false}`, or `data-glass="off"` on any ancestor) is Android.

## Props

| Prop | Type | Notes |
|---|---|---|
| `mode` | `'default' \| 'highlighted' \| 'active'` | Figma Mode |
| `dark` | `boolean` | Figma Dark=On |
| `glass` | `boolean` | Figma Glass. Default `true` (iOS); `false` = Android |
| `kind` | `'control' \| 'field' \| 'bar' \| 'flat' \| 'card'` | A recipe from the table above. Default `field` |
| `shadows`, `fill`, `effect` | `boolean` | `false` hides that layer, as a Figma instance does |
| `sheen` | `boolean` | Puts the controls' sheen on the Glass Effect |
| `activeFill` | `boolean` | Overrides the mode's Active Fill |
| `size`, `width`, `height`, `radius` | `number` | Size of the surface; radius defaults to full |
| `attrs` | `object` | Extra attributes for the element (`type`, `onClick`, `aria-*`) |
| `as`, `role`, `ariaLabel`, `className`, `style`, `children` | | |

## Platforms

- **iOS:** Glass=On is the system Liquid Glass material (`.glassEffect()`, iOS 26). Do not rebuild it from these numbers.
- **Android:** Glass=Off, and every value is exact: background blur 10 (Figma units; 5px in CSS) behind the Default Fill, then the 5% Ink inner shadow. Android's blur radius is not Figma's radius, so match the blur on a device.
- **Web:** frost and rims are approximations. Refraction, dispersion and the specular light have no CSS equivalent; the fill is raised at the top to match Figma's render.

## Use

- Glass sits over content that moves (scrolling lists, photos). On a flat, still background use a solid surface.
- Over photos and video, use the Darkmode controls (`dark`) for contrast.
- Respect Reduce Transparency: the engine turns every glass opaque under `prefers-reduced-transparency: reduce` and where `backdrop-filter` is missing.

## Don't

- Don't put text on `bar` or light `control` glass over a busy photo without the Darkmode variant; contrast is not guaranteed.
- Don't stack a glass inside a glass with its own blur; the current tab pill drops its blur for that reason.


---

# Guide

A preparation guide: hint widgets that scroll sideways with page dots, in a white card (default) or plain.

**Figma source:** 🃏 Cards › Partials (`mg7egvNbr2ciMP04Ig2XDl`) › Guide (Default, Variant2). Read 9 November 2026.

## Anatomy

- Default: top padding 48, side 8; white card (Glass/Full) with padding 0/18/26, Collaps header, hints gap 4, dots
- Plain: section title (tight), white hints, dots
- Dots: 6 × 6 Pearl, current 16 × 6 Mist, gap 12, follow the scroll

## Logic

- Transformational intent: getting ready for a rite.
- Commitment: a private checklist; never shame unticked items.
- Data: one CMS section = `{ pattern, title, tag?, actionLabel?, items[] }` (see Page).

## Don't

- Do not restyle the cards inside; configure them.
- Do not nest a pattern inside another pattern.

## Native

iOS: a `Section` in a `ScrollView`/`List` with a horizontal `ScrollView` + `LazyHStack` for rows. Android: a `LazyColumn` item with a `LazyRow` (contentPadding 8 dp, spacedBy 8 dp). Rows snap to items.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# HeaderTabs

Segmented tabs for switching views inside one screen. Each tab can carry an icon, a description, a counter, an information icon and an updates dot.

**Figma source:** [🎹 Tabs › 🧩 Tabs — Final](https://www.figma.com/design/t4vGzLmqSgIwWuQPrsRyFY/?node-id=68837-1272) — `Header Tabs` (Size 32 / 44 × Background On / Off × Darkmode, Show Item 3–8) on `_Tab_Master_Status` (Size × Type Default / Icon Only × Status On / Off / Disabled × Style Ghost / Gray) on the super master `_Tab_Master` (every element on / off), with `_Number` for the counter. Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**7 December 2026 (rebuilt):** the tabs are 32 or 44 high (44 is Apple's minimum touch target; at 32 the hit area is extended to 44 in code). Every size aliases the Foundation scale through the local `Tabs Setup` collection, every colour a Foundation colour through `Tabs Colors` (Light / Dark). Type is the Foundation styles with their own line heights; the description under a 32 tab uses the new `Light/Notes/Sub Note` (10). Label and description are always shown in full. The old Header Tabs, `_Header Tabs` and `_Tab_Master_Status` sets are deprecated; every DL file was moved to the new ones on 7 Dec, keeping each tab's text and icons.

**18 November 2026 (Golf Carts review, GC-R11):** on a page the tabs span the full width and share it equally (two tabs 50/50): `fill` (default). `fill={false}` hugs.

## Anatomy

| Part | 32 | 44 | Token |
|---|---|---|---|
| Track (Background On) | 40 high: padding 4, tabs 4 apart | 52 high | `space-xxs`, `surface-02-ivory` (Darkmode `surface-05-smoke`) |
| Tab | 32 high, side padding 12 | 44 high, side padding 18 | `scale-32` / `scale-44`, `space-sm` / `space-nr`, `radius-full` |
| Icon-only tab | 32 square, padding 8 | 44 square, padding 12 | `space-xs` / `space-sm` |
| Gap inside a tab | 4 | 4 | `space-xxs` |
| Icon | 16 | 20 | `dimension-sm` / `dimension-nr` |
| Information icon | 12 | 16 | `dimension-xs` / `dimension-sm` |
| Label | Regular Notes 2 (12 / 128%) | Regular Notes 1 (14 / 128%) | `text-heading`; Off in Darkmode `text-inverse` |
| Description | Light Notes Sub Note (10 / 128%) | Light Notes 2 (12 / 128%) | `text-note`; Off in Darkmode `text-inverse` |
| Counter (`_Number`) | 16 high, padding 4, Regular Notes 2 | 20 high, padding 6 | Default `surface-05-smoke` + `text-inverse`; Darkmode white + `text-heading`; Alert, Success, Gold, White |
| Updates dot | 6, 8 from the end, 4 from the top | 8 | `scale-06` / `scale-08`, `alerts-surface-solid-error` |
| On | white, −6 6 30 −12 Ink 5% (Shadow/XS) | same | `surface-01-white` |
| Off, Style Ghost (track) | no fill | same | — |
| Off, Style Gray (no track) | Ivory pill; Darkmode Slate | same | `surface-02-ivory`, `surface-07-slate` |
| Disabled | content Smoke; Darkmode Ash | same | `surface-05-smoke`, `surface-06-ash` |

Order (RTL, from the start): icon › label and description › counter › information. Label and description fit: 15.4 + 12.8 = 28.2 in 32; 17.9 + 15.4 = 33.3 in 44.

## Props

| Prop | Type | Notes |
|---|---|---|
| `tabs` | `(string \| { label?, desc?, icon?, iconOnly?, count?, countStatus?, info?, updates?, disabled?, ariaLabel? })[]` | 2 to 8 tabs (Show Item 3–8) |
| `active` | `number` | The starting tab; the tabs keep their own state |
| `size` | `'32' \| '44'` (`'sm'`, `'lr'`) | Tab height |
| `background` | `boolean` | `false` = Background Off: no track, Gray tabs |
| `darkmode` | `boolean` | Darkmode On, for imagery |
| `fill` | `boolean` | Span the container, every tab an equal share (default) |
| `light` | `boolean` | The glass toolbar tabs (GlassBG `field`), not this set |
| `onChange` | `(index) => void` | Called when the person picks a tab |
| `ariaLabel` | `string` | Names the tab list |
| `dark` | `boolean` | Older name for `darkmode` |

## Use

- Two to four short labels on a phone; up to eight where the screen is wide.
- Use 44 where the tabs are the main control on the screen; 32 inside cards and toolbars.
- A description is a short fact about that view (a count, a date, a state), shown in full.
- An icon-only tab takes its label or `ariaLabel` as its accessible name.

## Don't

- Do not use for navigation between sections of the app.
- Do not use Updates as a nudge to come back: it marks a real change in that view.
- Do not shrink the type or the height to fit more tabs: drop to fewer tabs or hug.

## You provide

The content (labels, descriptions, counts, icons from the DL set) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# Hint

One line of help, information, warning, error or success under a field or block.

**Figma source:** [⌨️ Inputs › Hint](https://www.figma.com/design/DATayAnynnSQqdJQLAi7DR/?node-id=68416-100008) (Hint, Error, Info, Warning, Success; Success added 11 November 2026, with the `clapping-02` icon). Icons (re-read 24 November 2026): Hint and Info `information-circle`, Warning `spam`, Error `alert-circle`, Success `clapping-02`, 20 at the start; text Notes 2 (12) in the type colour; 20 high. Code drew Warning with `alert-circle` until today. Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

## Props

| Prop | Type | Notes |
|---|---|---|
| `type` | `'hint' \| 'info' \| 'warning' \| 'error' \| 'success'` | Error is announced to screen readers |
| `children` | `text` |  |
| `id` | `string` |  |

## Use

- Keep it to one line. Lead with what the person can do.

## Don't

- Do not stack more than one hint per field.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# HintWidget

A preparation tip people can tick off: icon, title, details and a link chip.

**Figma source:** Hints Widget (Direction Vertical, Horizontal) in 🃏 Cards › Partials (`mg7egvNbr2ciMP04Ig2XDl`). Read 9 November 2026.

**24 November 2026 (Figma re-read):** the Vertical, Horizontal and Direction3 examples use the Amethyst shade (`tone="amethyst"`, #f0e5fa); Direction4 (`direction="logo"`) is Emerald with a white fade from 59% (`tone="emerald"`) and a 44 logo (was 48). Figma note: `Direction3` and `Direction4` are placeholder names and Direction3 duplicates Horizontal with a second icon slot (`Icon2`).

**14 November 2026:** Figma has 4 directions. `Direction3` is Horizontal again with the icon in a second slot (`Icon2`), so code keeps `horizontal`. `Direction4` is new and becomes `direction="logo"`: 234 × 212, padding 26 / 20, gap 18, a partner logo 48 (Cards › Logo Icons), title `body-1-regular` (18), details `notes-1-regular` (14), no tick box. Its sample text names an airline: use it for a real service the person is booking, never as an advert (known issue F5).

## Props

| Prop | Type | Notes |
|---|---|---|
| `action` | `string` |  |
| `checkLabel` | `string` |  |
| `checkable` | `boolean` |  |
| `checked` | `boolean` |  |
| `details` | `string` |  |
| `direction` | `'vertical' \| 'horizontal' \| 'logo'` | `logo` = Figma Direction4 (14 Nov 2026): logo 48, title 18, details 14, no tick box |
| `href` | `string` |  |
| `iconName` | `string` |  |
| `logo` | `string \| React.ReactNode` |  |
| `logoAlt` | `string` |  |
| `title` | `string` |  |
| `tone` | `'white' \| 'teal' \| 'saffron' \| 'amethyst' \| 'olive'` |  |

## Anatomy

- 200 × 168, padding 26/18, gap 12, radius 18
- Top row: icon 24 at the start, tick box 18 (Longing border, radius 4) at the end
- Title `body-2-regular`, details `notes-2-light`, White XS chip with the link (18 high; invisible padding gives it a 48 target)
- Tones: Quran teal, saffron, amethyst, olive shades with a 1 px 2% inner line, or white with Glass/Full

## Logic

- Transformational / Functional: readiness for a rite. The tick is a personal checklist (Self-Control & Commitment), stored per user, never shared.
- Feedback: ticking shows progress; do not celebrate or gamify it.

## Don't

- Do not use for alerts or deadlines (use NoticeBar).

## Native

The tick is a toggle button with an accessible name ("تم: <title>").

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# HotelCard

A hotel result: photo, name, distance, rating, room features and price.

**Figma source:** 🪁 Booking Experience › 🏖️ Tickets and Reservation › Hotel. Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**5 December 2026:** the 🏖️ Travel file is now [🪁 Booking Experience](https://www.figma.com/design/ozi4A2gUbVXbzbUJ3MF4uU/?node-id=70393-17066) (same file, renamed); its parts live on the 🏖️ Tickets and Reservation page. No change to this component.

**17 November 2026:** 373 wide, radius 18, white with Glass/Full. Photo 280 high inside an 8 inset, radius 14, Shadow/SM, a dark fade at the bottom, featured chips top start (Gold «إختيارات نسك» with the Nusuk mark, White «إلغاء حجز مجاني»), favourite top end, pagination dots. Name Body 1, distance Notes 2 Light with the Haramain mark, rating (star, warning) and reviews on the end side; room features in Notes 2 Light with 16 icons and 2-dot separators. A dashed rule, then nights (Notes 1 Light), the bookings note (gold, fire-03), price 28 with riyal, the old price struck in error red and the discount chip. The preview photo is the one in the Figma Hotel component.

## Props

| Prop | Type | Notes |
|---|---|---|
| `image` | `string` | Photo url |
| `photos, photo` | `number` | Dots and current photo |
| `specs` | `{label, state, nusuk}[]` |  |
| `favourite` | `boolean` |  |
| `name, distance, rating, reviews` | `string` |  |
| `features` | `{label, iconName}[]` |  |
| `nights, hot` | `string` | `hot: false` hides the note |
| `price, oldPrice, discount` | `string` |  |
| `favouriteLabel` | `string` | Name of the favourite toggle, default «المفضلة» |
| `imageAlt` | `string` | Alt text of the photo |

## Use

- Show distance to the Haram first.
- Show the bookings note only with a real count.

## Don't

- Do not invent a discount or a bookings count.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# Icon

A 24px stroke glyph in the current text colour, sized by the `dimension-*` tokens.

**Figma source:** 🎨 Icons (Hugeicons, 4,428 sets). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

## Props

| Prop | Type | Notes |
|---|---|---|
| `name` | `string` | **Hugeicons and Nusuk icons exported from Figma (8, 9, 11, 12 and 14 November 2026), 143 in all; added 14 November, night: checkmark-circle-02 is now the Stroke Standard glyph (Alert success) and the solid glyph is checkmark-circle-02-solid (DropdownItem); added 14 November, later: checkmark-circle-02, checkmark-square-02, download-04, package-search, package-receive, delivery-truck-02, package-out-of-stock, delivery-view-01, money-exchange-01; added 14 November: search-list-01, car-02, infinity-01, play-list, book-open-02 (each with -solid), airplane-02-solid, document-validation:** absher, airplane-01, airplane-02, airplane-landing-02, airplane-take-off-02, alert-02, alert-circle, arrow-down-01, arrow-expand-02, arrow-left-01, arrow-left-right, arrow-left-02, arrow-right-01, arrow-right-02, audit-01, bank, bed-double, berlin-tower, calendar-04, calendar-remove-02, call, camera-02, cancel-01, cancel-circle, checkmark-badge-02, checkmark-circle-02-solid, clapping-02, contact-02, customer-service-01, customer-support, delete-03, door-02, dua, favourite, filter, fire-03, flag-02, golf-cart, google-maps, gps-01, haji, hajj, hajj-service, hajj-service-solid, hajj-solid, hijab, hourglass, id, identification, image-02, internet, kaaba-01, live-streaming-02, loading-03, location-01, madinah, madinah-city, madinah-solid, mail-at-sign-01, mail-validation-01, makkah-city, man-woman, maps, masjid-gates-solid, menu-circle, more-horizontal, more-vertical, nafath, notification-01, nusuk, nusuk-logo, package, package-moving, package-process, package-remove, palm, palm-solid, passport-01, play, plus-sign, qr-code, quote-up, quran-01, rajhi, rawdah, remove-01, return-request, riyal, riyal-sharp, route-02, safe-delivery-01, scissor, search-01, security-password, share-05, shopping-basket-01, sidebar-left, simcard-02, smart-phone-04, sorting-05, spam, speed-train-01, star, stars, store-03, store-03-solid, student-card, sujood, thumbs-up, tick-02, tick-double-02, ticket-03, time-02, time-quarter-pass, truck-delivery, umrah, user, user-03, user-circle, user-group-02, user-story, view |
| `size` | `'sm' \| 'nr'` | 16px or 20px; default 24px |
| `label` | `string` | Accessible name; omit for decorative icons |
| `flip` | `boolean` | Mirror in RTL (directional glyphs) |
| `cls` | `string` |  |

## Use

- Icons sit beside a label or inside a control that names them.
- Directional icons (back, forward) mirror in Arabic.

## Don't

- Do not draw new icons. These are stand-ins for previews; production uses the Hugeicons set from 🎨 Icons.
- Do not use colour alone to carry meaning.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# InfoTile

A compact metric tile: temperature, crowding, humidity.

**Figma source:** 🪁 Booking Experience › 📅 Date & Time › Information (Default, Good, Alert, Danger). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**5 December 2026:** the source is now [🪁 Booking Experience › 📅 Date & Time › Information](https://www.figma.com/design/ozi4A2gUbVXbzbUJ3MF4uU/?node-id=72212-11953); 📅 Date & Time is a deprecated backup. The set is identical to the backup's, so the tile is unchanged.

**15 November 2026, evening:** 125 wide, radius 18, padding 12 / 26 / 8; the title (12) has a 16 icon (sun-03) after it and the value (32) a 12 unit (℃); each status colours text and icon (Success, Warning, Error alert colours).

## Props

| Prop | Type | Notes |
|---|---|---|
| `status` | `'default' \| 'good' \| 'alert' \| 'danger'` |  |
| `title` | `string` |  |
| `value` | `string` |  |
| `iconName` | `string \| false` | Default sun-03 |
| `unit` | `string \| false` | Default ℃ |

## Use

- Pair with advice the person can act on.

## Don't

- Do not alarm without guidance.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# Leaderboard

One featured media card, full width, with the fade surface. No section title.

**Figma source:** 🃏 Cards › Partials (`mg7egvNbr2ciMP04Ig2XDl`) › Leaderboard (402 × 504). Read 9 November 2026.

## Anatomy

- Top padding 48, side padding 8
- MediaCard 386 × 456, fade surface

## Logic

- Desire → intent: one featured offer.
- Use once per page; it carries the strongest visual weight.
- Data: one CMS section = `{ pattern, title, tag?, actionLabel?, items[] }` (see Page).

## Don't

- Do not restyle the cards inside; configure them.
- Do not nest a pattern inside another pattern.

## Native

iOS: a `Section` in a `ScrollView`/`List` with a horizontal `ScrollView` + `LazyHStack` for rows. Android: a `LazyColumn` item with a `LazyRow` (contentPadding 8 dp, spacedBy 8 dp). Rows snap to items.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# ListSideBySide

Pages of two horizontal playlist cards that scroll sideways.

**Figma source:** 🃏 Cards › Partials (`mg7egvNbr2ciMP04Ig2XDl`) › List Side by Side (402 × 295). Read 9 November 2026.

## Anatomy

- Pages 330 wide, each two PlaylistCard (horizontal) with gap 18; pages gap 18, side padding 8

## Logic

- Spiritual desire with a known time cost (duration).
- Present bias: show duration so a small step is easy.
- Data: one CMS section = `{ pattern, title, tag?, actionLabel?, items[] }` (see Page).

## Don't

- Do not restyle the cards inside; configure them.
- Do not nest a pattern inside another pattern.

## Native

iOS: a `Section` in a `ScrollView`/`List` with a horizontal `ScrollView` + `LazyHStack` for rows. Android: a `LazyColumn` item with a `LazyRow` (contentPadding 8 dp, spacedBy 8 dp). Rows snap to items.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# LoginForm

The standard sign-in card: email or mobile, the one-time code, and the password with its criteria. New in the DL on 24 November 2026.

**Figma source:** [⌨️ Inputs › ✨ Standered Forms › Login Form](https://www.figma.com/design/DATayAnynnSQqdJQLAi7DR/?node-id=69471-5284) (Type Email, Mobile, OTP, Password × Status Default, Filled, Error, Setup; 12 variants) on `Login Master Form` (Status Default, Error), with ResendTimer (Resend OTP Off, On). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

## Anatomy

| Part | Spec | DL |
|---|---|---|
| Card | white, radius 22, padding 18, items 12 apart, soft shadow | `surface-01-white`, `space-nr` |
| Method tabs | Header Tabs SM, hugging, centred: «البريد الإلكتروني» · «رقم الجوال» | HeaderTabs `fill={false}` |
| Title | Body 2 (16), centred: «أدخل رمز التحقق», «أدخل كلمة المرور» | OTP and Password |
| Field | TextField input (email), mobile, otp or password with criteria | TextField |
| Continue | Primary MD, full width, «المتابعة» with `arrow-left-02`; disabled while empty or in error | Button |
| Help | Ghost LR «لديك مشكلة في الدخول لحسابك؟» | Button |
| Resend (OTP) | ResendTimer: `time-04` «يمكنك طلب رمز جديد بعد» 00:59, then `alert-02` «لم يصلك الرمز؟» «أعد الإرسال» | ResendTimer |

## Props

| Prop | Type | Notes |
|---|---|---|
| `type` | `'email' \| 'mobile' \| 'otp' \| 'password'` | |
| `status` | `'default' \| 'filled' \| 'error' \| 'setup'` | Setup = password creation with criteria in error |
| `value` / `placeholder` / `error` | `string` | Field content and error text (defaults from Figma) |
| `rules` | `(string \| { label, met })[]` | Password criteria |
| `tabs` | `boolean` | Show the method tabs. Default: Email and Mobile only |
| `canContinue` | `boolean` | Override the Continue state |
| `time` / `onResend` | `string` / `() => void` | OTP timer and resend |
| `onTab`, `onContinue`, `onHelp` | functions | |
| `title` | `string` | The form's title (OTP «أدخل رمز التحقق», Password «أدخل كلمة المرور») |
| `tabLabels` | `[string, string]` | The method tabs, default «البريد الإلكتروني» and «رقم الجوال» |
| `continueLabel` / `helpLabel` | `string` | The Continue button («المتابعة») and the help link («لديك مشكلة في الدخول لحسابك؟») |
| `ariaLabel` | `string` | Names the form, default «تسجيل الدخول» |

`ResendTimer` is exported too: `resend` (boolean), `time`, `label`, `prompt`, `resendLabel`, `onResend`.

## Use

- Keep Continue disabled until the field holds a valid value; say what is wrong under the field with an Error Messages Content text.
- Start the resend timer when the code is sent; offer «أعد الإرسال» only when it ends.

## Don't

- Do not add social sign-in or marketing to this card.
- Do not clear what the person typed when you show an error.

## Figma notes for the DL Manager

- The OTP error variant is named `Type=OTP, Status=Filled` (a duplicate name); it should be `Status=Error`.
- Mobile Default and Filled show the email tab as chosen; code chooses the mobile tab.
- The method tabs appear on the OTP Error and Password Setup variants but not their Default and Filled ones; code shows them for Email and Mobile only (`tabs` overrides).

## iOS and Android

A VStack / Column, spacing 12, padding 18, corner 22. The OTP field uses the system one-time-code content type (`.oneTimeCode`, `autofillHints = SMS_OTP_CODE`); the password field uses `.newPassword` in Setup.


---

# MapPin

A map pin for places and events.

**Figma source:** 🗺️ Map › Pint Event (Icon, Logo), Select Location (screen, widget), Full Map. Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

## Props

| Prop | Type | Notes |
|---|---|---|
| `iconName` | `string` |  |
| `label` | `string` |  |

## Use

- Every pin has an accessible name.

## Don't

- Do not rely on pin colour for meaning.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# MediaCard

A 250 × 330 content or commerce card: a full-bleed photo with a type pill on top and a white glass details panel below, in 18 types from article to hotel.

**Figma source:** [🃏 Cards (moved from 🏠 Landing Experience V2; variants and properties unchanged) › 🏠 CMS › Media Cards](https://www.figma.com/design/9qmiMkJqcEMFY8vbxhcP6r/%F0%9F%8F%A0-Landing-Experience-V2?node-id=18147-16068) — the `Media Cards` set (18 types), built on `_Highlight Master Component` (Solid BG On / Off), `_Media-Card`, `_Highlight-Icons` (20 type glyphs) and `_Highlight-Author`. **14 November 2026, night:** `_Highlight Master Component` is gone; the card is `_Media-Card` (Group × Solid BK) with `_Highlight-Icons` (21: Out of stock added); `Marketplace / Grid` is now `Marketplace`, and `Museum` is new (Ticket glyph, two Default MD chips, rating, price from, Secondary XS icon button). Museum is not coded yet: use `kind: 'ticket'` with `tags`, `rating` and the price meanwhile (known issue F42). This replaces the earlier 🃏 Cards › Media Cards card. Read on 4 November 2026.

**15 November 2026, evening:** 23 types. Marketplace is four types now — `Marketplace / List` (268), `Marketplace Grid` (189) and both `/ Out of stock`: pass `layout` and `outOfStock`; out of stock replaces the type pill with «نفد من المخزون» (package-out-of-stock) and the action with Notify me («نبهني» in the list, a full-width «نبهني عند التوفر» in the grid). `ADS` is coded as `type: 'ad'`: a photo and a mandatory ad label («إعلان», with `sponsor`). Figma labels the ADS card «اختيارات نسك», which is the editorial-picks label: an ad must say it is an ad (M4, known issue F46). Museum is still not coded (F42).

**17 November 2026, 21:35 ([🃏 Cards › Media Cards](https://www.figma.com/design/mg7egvNbr2ciMP04Ig2XDl/?node-id=70306-7276), 24 types):** new **Charity Card** ([node 70695:9609](https://www.figma.com/design/mg7egvNbr2ciMP04Ig2XDl/?node-id=70695-9609)): `type: 'charity'`, 386 × 330. The photo fills the card under the fade (white from 11.6% to 72.9%) and a white glow (622 × 429, blur 74); the head holds a White SM chip with a 14 icon at the start (`tag: { label, icon }`, Figma: «حملة رمضان 1448هـ» with `spoon-and-fork`); the details hold the title (Body 1 Regular) and `description` (Notes 2 Light, `text-subtle`), then one row: CircularProgress 44 (`progress`, 0–1, its percentage in the middle), the remaining amount (`remaining: { label, amount }`: label `text-content`, amount Headline 2 Regular in `text-link`), a 20 Pearl line, the collected amount (`collected: { label, amount }`, all `text-note`), 18 apart, and the Add to Cart CTA arrow at the end (`onOpen`, `ctaLabel`). The Marketplace Grid out-of-stock card now shows the Add to Cart CTA Notify me (bell at the end) under the price, as Figma does.

**Charity Card rules.** Every amount and the percentage come from the campaign's live totals, never rounded up; no countdown, no «لم يتبق إلا», no donor names, counts or ranks (M4); the card opens the campaign and the giving happens on its own page, so the act and the payment stay in separate frames (M9S). Figma's label «تم جمع» uses تم, which the writing guide avoids (F109): pass the content owner's wording.

## Anatomy

- **Card** 250 × 330, `radius-md` 18, `shadow-xs`. Text and layout run right to left.
- **Photo** fills the whole card behind everything (object-fit cover).
- **Head** (`space-nr` 18 padding, `space-sm` 12 gap): the tags row (type pill at the start, *اختيارات نسك* chip at the end) and the stage, which centres the play button.
- **Details panel**: `surface-01-white`, padding 18 / 18 / 26, gap 8, bottom corners `radius-md`. Holds title, From–To, spec chips, rating summary, meta line, author, price and the arrow, Athkar note — each only when its prop is set.
- **More** is its own layout: a `surface-screen-bk` → `surface-01-white` gradient with the title and arrow at the bottom.

## Effects (all implemented)

| Layer | Figma | Here |
|---|---|---|
| Card | `Shadow/XS`: drop 0 1 2 −1, #1A1C1F 4% | `box-shadow: var(--shadow-xs)` |
| Details panel (Solid BG = On) | `Glass/Full`: drop 0 1 2 −1 4% · inner 0 5 10 #1A1C1F 3% hard light · inner 0 1 0 white 50% · Glass (frost 2, refraction .4, depth 40, light 150° .8, dispersion .4) | `box-shadow: var(--glass-full)` + `backdrop-filter: blur(var(--blur-sm))`. Refraction, light and dispersion have no CSS equivalent; on an opaque panel they are not visible in Figma either. |
| Fade surface (Solid BG = Off) | Linear overlay white 0% at 11.7% → 100% at 73% · white ellipse 519 × 429 with layer blur 74 | `.mc-overlay` gradient and `.mc-glow` (`filter: blur(74px)`), both on `surface-01-white` so they follow dark themes |
| Author avatar | drop −2 2 4 −2, #1A1C1F 5% | `box-shadow: var(--shadow-avatar)` |
| Spec chips, arrow button | Linear Burn blend | Not reproduced: CSS has no linear burn and it breaks dark themes (library issue L3) |

## Types

| Type | Props |
|---|---|
| Article | `kind:'article'`, `meta` (reading time) |
| Short, Video | `play`, `meta`, `cta:false` |
| Sound | `kind:'sound'`, `author:{name, avatar}` |
| Image | `kind:'image'`, `meta` |
| Attraction, Activity | `kind`, `selected` (اختيارات نسك), `price`; Activity adds `rating`, `tags` |
| Restaurants | `kind:'restaurant'`, `rating`, `tags` |
| Package | `kind:'package'`, `rating`, `tags`, `price`, `cta:false` |
| Flight, Train, Hotel | `kind`, `price`; Hotel adds `rating`, `tags` |
| Streem (live) | `live`, `play`, `meta`, `metaIcon:'hajjService'`, `cta:false` |
| Marketplace add to cart | `kind:'marketplace'`, `price` |
| Ticket | `kind:'ticket'`, `kindLabel`, `rating`, `tags`, `meta`, `price` |
| Athkar | `kind:'athkar'`, `meta`; the master's Athkar note is `note` |
| Author | photo only, `meta`, `cta:false` |
| More | `type:'more'`, `title` |

**10 November 2026:** Marketplace cards: `layout="list"` (268 wide) or `"grid"` (189), and `cart="cart" | "notify-me"` to show the Add to Cart control instead of the arrow.

## Props

| Prop | Type | Notes |
|---|---|---|
| `type` | `'card' \| 'more' \| 'ad' \| 'charity'` | `more` renders the "browse more" tile; `ad` the ADS card with its ad label (`adLabel`, `sponsor`, `href`); `charity` the Charity Card (386 wide) |
| `tag, description, progress, progressText, progressLabel, remaining, collected, onOpen` | Charity Card | `tag: { label, icon }`; `remaining` and `collected`: `{ label, amount }`; `progress` 0–1; `progressText` replaces the percentage in the ring; `progressLabel` is its spoken name |
| `adLabel, sponsor, href` | `string` | `type: 'ad'` |
| `notifyLabel, onNotify` | `string, fn` | Out of stock |
| `outOfStock` | `boolean` | Marketplace out of stock: «نفد من المخزون» pill and Notify me (`notifyLabel`, `onNotify`) |
| `surface` | `'glass' \| 'fade'` | Solid BG = On (default, every type in the set) or Off |
| `image`, `imageAlt` | `string` | The photo; alt text when it carries meaning (a person, a place) |
| `kind`, `kindLabel` | `string` | Type pill: article, sound, image, video, story, attraction, activity, restaurant, package, flight, train, hotel, marketplace, ticket, athkar, profile, hajj, umrah, rawdah. The label defaults to the Arabic name |
| `live`, `liveLabel` | `boolean`, `string` | Live pill (مباشر) instead of the type pill |
| `selected`, `selectedLabel` | `boolean`, `string` | The gold *اختيارات نسك* chip (Show Nusuk Selections) |
| `play` | `boolean` | Centred play button (Video Play) |
| `title` | `string` | Body 1, two lines at most |
| `fromTo` | `[string, string]` | Show From To |
| `tags`, `rating` | `string[]`, `number` | Tags cloud: spec chips and the star chip |
| `reviews` | `{count, score}` | Show Rating |
| `meta`, `metaIcon` | `string` | The single meta line (hashtag, reading time, place) and an optional glyph (`hajjService`, `news`) |
| `author` | `{name, avatar}` | Show Author |
| `price`, `priceLabel` | `string` | Show Price + Price Unit, with the Saudi riyal sign |
| `discount` | `{label, was}` | Discount tag and struck old price |
| `cta`, `ctaLabel` | `boolean`, `string` | The arrow button; on by default, give it a label for screen readers |
| `note` | `string` | Athkar note with the gold clock |
| `cart` | `boolean \| AddToCartStatus` | Replaces the arrow with the Add to Cart control |
| `cartProps` | `Partial<AddToCartCTAProps>` |  |
| `height` | `number \| string` |  |
| `layout` | `'list' \| 'grid'` | Marketplace cards: 'list' is 268 wide, 'grid' 189 |
| `playLabel` | `string` |  |
| `width` | `number \| string` |  |
| `tagIcon` | `string` | DL icon in the tag chip when `tag` is a string |

## Use

- Use it in sliders and grids on landing pages; keep a row to one surface (glass or fade).
- One action per card: the arrow opens the item. The play button plays it in place.
- Show *اختيارات نسك* only for items Nusuk actually curates.
- Prices use Western digits and the riyal sign; the old price is struck through.

## Don't

- Don't put text on the photo besides the two pills.
- Don't invent scarcity or countdowns on the card; the discount tag states a real reduction only.
- Don't restyle the panel, radius or shadows. Need a new type? Request it.

## You provide

The photo (from Visual Assets or the CMS), the copy, and the container. Colour, type, radius, spacing and effects come from the tokens.

## Known gaps in the source

- Chip and *اختيارات نسك* text is 10 px (Chips XS, 18 high, since 9 November 2026), still below the 12 px minimum (K2). Figma sets these chips to SM and MD but they render XS (CH1).
- Prices are set in *Saans-TRIAL* and chip text in *Ping AR + LT*; this card uses IBM Plex Sans Arabic for prices.
- On every type except Attraction and Activity, the *اختيارات نسك* chip is hidden by 0% opacity instead of its property.
- The fade overlay and glow are hard-coded white in Figma; here they follow the theme.
- Add to cart and the Logos group exist on the master but are hidden in every type; they stay in Figma.


---

# MemberCard

A person in a booking: the main pilgrim or a companion. Full width with an action, compact for grids, swipeable, or selectable.

**Figma source:** 🃏 Cards › Member Card / Default (Horizontal [Full, Horizontal] × Disabled), / Actionable (Swaped), / Selection (Selected); `_Card Avatar`, `_Badge Type` (Absher, Contact). Read 8 November 2026.

**5 December 2026 ([🃏 Cards › Member Card](https://www.figma.com/design/mg7egvNbr2ciMP04Ig2XDl/?node-id=68400-9755)):** Member Card / Default gains **Gray BG** (`gray`): Ivory with no shadow, Full and Horizontal. Member Card / Selection now draws Selected=On as a **Primary XS Green** tick and Off as a Secondary XS tick, so the old swap (K1) is fixed in Figma and the code follows it.

**7 December 2026 (Figma re-read):** the full card is 110 high: the meta row under the name is a 24-high chip with 12px text and a 14 icon (was 18 high, 10px, 12).

## Props

| Prop | Type | Notes |
|---|---|---|
| `name, details` | `string` | `body-2-regular` + `notes-1-light` |
| `meta` | `string` | Small line with an arrow under the details: 18 high, text 10, icon 12 (Figma Chips MD with Background Off, rendered XS; CH1) |
| `badge` | `'absher' \| 'contact'` | 16px badge on the avatar |
| `layout` | `'full' \| 'compact'` | compact = Figma Horizontal, 140 wide |
| `action` | `string` | Primary XS CTA with arrow |
| `actionable` | `boolean` | More menu instead of the CTA |
| `swiped` | `boolean` | Shows the delete and favourite tiles on the trailing side: left in Arabic, right in English |
| `selectLabel, moreLabel, deleteLabel, starLabel` | `string` | Names for the icon buttons (Arabic by default) |
| `selectable, selected` | `boolean` | Secondary XS tick |
| `disabled` | `boolean` | Pearl, 70% |
| `gray` | `boolean` | Figma Gray BG: Ivory, no shadow (5 Dec 2026) |
| `grayBg` | `boolean` | Older name for `gray` |
| `src, initials, people` | `…` | Avatar 42px with the `_Card Avatar` shadow (−6, 6, blur 30, spread −12, Ink 5%); `people: 2` shows two |
| `horizontal` | `'Horizontal' \| 'Vertical'` | Figma's property name; `'Horizontal'` = `layout: 'compact'` |

## Use

- Card: white, radius 18, padding 18, gap 12, Glass/Full shadow.

## Don't

- Do not show both an action and a selection tick.

## Known issues

- Selection (K1) is fixed in Figma on 2 December 2026: On is the Green tick.
- The meta line is 10px (8px until 9 November 2026), below the 12px minimum for body text (K2).

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# NoticeBar

An inline message that sits in the page: default, info, alert, success or error.

**Figma source:** [‼️ Status Handlers › NoticeBar](https://www.figma.com/design/9yOrGPTn04ZTx3uiDZ5d9o?node-id=68392-31987) (Color Info, Alert, Success, Error, Default) on [`_NoticeBar Master`](https://www.figma.com/design/9yOrGPTn04ZTx3uiDZ5d9o?node-id=69240-4184) (booleans CTA, Close, Description), and [NoticeBar Location](https://www.figma.com/design/9yOrGPTn04ZTx3uiDZ5d9o?node-id=69678-3983). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**17 November 2026:** the master's booleans are props (`action`, `onClose`, the description); each colour has Figma's glyph; Shadow/XS as drawn; `hug` is NoticeBar Location.

## Figma

- Radius 18, padding 18, 8 between the title row and the description.
- Title row: the 20 glyph (Default `alert-circle`, Info `information-circle`, Alert `spam`, Error `alert-02`, Success `tick-double-02`), the title `notes-1-regular` in Alerts/Text/<colour>, a Ghost XS (CTA) and a 19 `multiplication-sign` (Close).
- Description: `notes-1-regular` in Alerts/Icons/Reject, 26 in from the start.
- NoticeBar Location: the bar sized to its text, at the top of the screen in the toolbar row.

## Props

| Prop | Type | Notes |
|---|---|---|
| `color` | `'default' \| 'info' \| 'alert' \| 'success' \| 'error'` | Default `default` |
| `title` | `string` |  |
| `children` | `node` | Description |
| `description` | `node` | Same as `children` |
| `action`, `onAction` | `string`, `() => void` | CTA: a Ghost XS |
| `onClose` | `() => void` | Shows Close |
| `iconName` | `string` | Overrides the colour's glyph |
| `hug` | `boolean` | NoticeBar Location: as wide as its text |

## Use

- Short and specific. Pair with an action when there is one.

## Don't

- Do not stack more than one notice per screen.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# NpsScale

The "how likely are you to recommend" row: numbered circles with end labels.

**Figma source:** [⭐️ Rating & CSAT › Customer Feedback › Recommendation](https://www.figma.com/design/aBwaxX7ipeurOVoQXNC2Kl?node-id=76392-4735) (unpublished, 16 November 2026). Mirrors the NPS block inside Customer Feedback; it is not a separate Figma set yet.

**Read 16 November 2026:** 37 circles; 1–6 on `alerts-surface-error`, 7–8 on `alerts-surface-warning`, 9–10 on `alerts-surface-success`; numbers `notes-1-regular` in `text-subtle`; end labels `notes-2-regular` in `text-content`. Figma starts at **1** and has no picked state. Code defaults to Figma (1–10) and offers `from={0}` for the standard 0–10 scale; the picked number is Ink with white text until Figma draws one (Q-D25, Q-D26).

## Props

| Prop | Type | Notes |
|---|---|---|
| `question` | `string` | Shown above the row and names the radio group |
| `from` | `0 \| 1` | First number. Default 1 (Figma); 0 = standard NPS |
| `value` | `number` | Controlled when `onChange` is passed |
| `onChange` | `(value: number) => void` | |
| `lowLabel` | `string` | Default «غير مرجّح إطلاقًا» |
| `highLabel` | `string` | Default «مرجّح جدًا» |

## Use

- Ask once per journey, after the outcome, and never in the same sheet as a payment or a complaint.
- Report NPS as % promoters (9–10) minus % detractors (0–6, or 1–6 on the Figma scale; the two are not comparable).

## Don't

- Do not mix 1–10 and 0–10 data in one report.

## You provide

The question. Colour, type and spacing come from the tokens.


---

# Nudge

One announcement above the bottom navigation: an illustration, one line and one action.

**Figma source:** 🧭 Navigation › Nudges (Expand On / Off) on `_Nudges Master`. Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

## Props

| Prop | Type | Notes |
|---|---|---|
| `title` | `string` | One line |
| `expand` | `boolean` | `false` mirrors Expand=Off (60% scale, N17): do not ship |
| `art` | `node \| false` | The illustration from Visual Assets; a Kaaba icon stands in |
| `actionLabel / onAction` | `string / fn` | The accessible name and the action |

## Use

- A real, dated event: registration opens, a permit is ready.
- One at a time; it follows the interrupt tiers (DESIGN.md › M9S).

## Don't

- No promotions, no countdowns, nothing in a sacred window.
- No second line and no second action.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# NusukCard

The person's Nusuk identity and payment cards: Nusuk ID (seven sub-categories), the small ID tiles (Nusuk ID, Rawdah permit, Hajj permit), the Nusuk mada card and the wallet prompt. New in the DL on 24 November 2026.

**Figma source:** [🃏 Cards › Nusuk Cards](https://www.figma.com/design/mg7egvNbr2ciMP04Ig2XDl/?node-id=70838-7738) (Cards Nusuk ID, Wallet, Card × Small Off, On × Sub Category; 13 variants) on Nusuk ID Master (Priority, Hajj Card), Bank Card and Nusuk Cards Mini.

## Anatomy

| Part | Spec |
|---|---|
| Nusuk ID | 386 × 226. A 43 header in the sub-category colour with the card name (10, white, centred); the white body (radius 18, padding 12, items 12 apart) sits 21 over it |
| Header colours | Default `#cbcccd` بطاقة مستخدم نسك · Tour Guide `#636669` بطاقة مرشد سياحى · Hajj Emp `#070808` بطاقة منسوبى وزارة الحج · Charity `#1c664b` بطاقة متطوع · Work `#7f26d9` بطاقة عمل · Hajj `#d99726` بطاقة تصريح حج (with the company name, the Hajj guilloché and the 1447 tag) · Umrah `#573d1c` بطاقة تصريح عمرة |
| Body | Logos row (Nusuk at the start, MoH at the end); photo 82, radius 14; name Body 2 (16); flag, nationality and document number Notes 2 (12); QR 95 with the Nusuk ID and copy at the end |
| Small ID | 164 × 172, radius 18, padding 12 / 18 / 12 / 8, 18 apart: label (14), a 56 avatar with an optional Gold XS `disability-02` chip (`priority`), nationality and number. Rawdah: green glow; Hajj Card: guilloché and the tag |
| Card | 386 × 226 black mada card, left to right: Nusuk and bank logos, •••• + last four and mada, NAME and EXPIRY DATE, Mastercard. Small: white, mada and Mastercard, «الرصيد الحالي» and the balance with the riyal sign |
| Wallet | small: the card illustration and «أكمل بياناتك لتفعيل محفظة نُسك» with the arrow |

**7 December 2026 (Figma re-read):** 🃏 Cards removed the border look and kept only the XS effect. Nusuk ID: 386 × 226 (the person block is 144 high, bottom-aligned), `shadow-xs` plus the variant's −6 6 30 −12 at 5%, the white body casts `shadow-up` under the coloured header, no `glass-full`. QR box 95 with radius 8 and a soft −3.3 3.3 16.5 shadow at 5%, QR 75, sitting at the card's left edge with the Nusuk ID number under it and the copy icon to the number's right. The Hajj tag overlaps the photo's edge by 15. Mini cards: radius 12 and one 0 0.9 1.8 shadow at 3% (Rawdah keeps radius 18); the mini Hajj tag is 39 × 49, 10 from the corner.

## Props

| Prop | Type | Notes |
|---|---|---|
| `cards` | `'Nusuk ID' \| 'Wallet' \| 'Card'` | Figma Cards |
| `small` | `boolean` | Figma Small |
| `subCategory` | `'Default' \| 'Tour Guide' \| 'Hajj Emp' \| 'Charity' \| 'Work' \| 'Hajj' \| 'Umrah'`; small: `'Default' \| 'Rawdah' \| 'Hajj Card'` | |
| `photo`, `name`, `nationality`, `flag` / `flagSrc`, `documentNumber`, `nusukId`, `qr` | | The person's data; `qr` is the real code image (the sample QR is for mockups) |
| `company`, `title`, `headColor`, `label` | | Hajj company; override the header or label |
| `priority` | `boolean` | Small ID: the gold accessibility chip |
| `last4`, `holder`, `expiry`, `balance` | | Card |
| `onCopy`, `onClick`, `href` | | |
| `bankName` | `string` | Card: alt text of the bank mark |
| `nameLabel`, `expiryLabel` | `string` | Card: the NAME and EXPIRY DATE captions |
| `balanceLabel` | `string` | Small card: the balance caption, default «الرصيد الحالي» |
| `copyLabel`, `qrLabel`, `tagAlt` | `string` | Names of the copy button and the QR image; alt text of the Hajj permit tag |
| `ariaLabel` | `string` | Names the card, default «بطاقة نسك» |
| `kind`, `sub` | `string` | Older names for `cards` and `subCategory` |

## Use

- Show the real QR from the service; never a static image in production.
- The ID is a document: no marketing, no badges beyond the Figma ones.

## Don't

- Do not recolour the header outside the seven sub-categories.

## iOS and Android

Build as a card view with the header as a separate layer under the body (body offset −21). Logos and the guilloché are bundled assets; the QR is generated on device (CIQRCodeGenerator / ZXing). Card numbers and IDs are left to right.

## Known issues

- The Hajj variant's photo overflows the card's end edge in Figma; code keeps it inside.
- Assets (logos, sample QR, backgrounds) are rendered from Figma into the bundle (about 60 KB).


---

# OptionCard

A choice or setting in a list: with an action, a counter, an icon on top, or a requirement.

**Figma source:** 🃏 Cards › Option Cards (13 types) on `_Master Card` (Mode Default / Transparent / Gray).

**5 December 2026 ([🃏 Cards › Option Cards](https://www.figma.com/design/mg7egvNbr2ciMP04Ig2XDl/?node-id=68435-974), 14 types):** new type **Select**: a 16 ring (Checkbox Icon Master, Longing 1.5; filled Illumination with a tick when chosen) at the start, the description in Body 2 with two MD chips without a background under it (Default with `student-card` for an ID, Success with `arrow-left-02` for a link), and at the end two XS icon buttons: approve (`tick-02`, Green, solid) and reject (`cancel-01`, Fate). Product's sample now shows a photo; the code was already an Avatar.

**18 November 2026 (Golf Carts review, F115, GC-R15):** rows are 18 all round: 60 high on one line, 66 with a small action, 78 with title and description. An empty `title` or `description` renders nothing, and the card spans its container (no 359 cap). Option Cards are list rows, not content cards: STD-07's 26/18 does not apply.

**17 November 2026, revised cards:** the preview now follows the Figma order and names. Figma's names are accepted as `type`: `default` (title + description, no icon, no action), `with-icon` (lead icon, no action), `simple-list`, `with-action` (no icon), `icon-with-action`, `2-actions`, `2-actions-on`, `counter`, `lr-icon-with-action`, `lr-icon`, `top-icon` / `icon-top`, `requirement-item`, `product`. 2 Actions, 2 Actions On and Counter no longer draw a lead icon (Figma has none; pass `iconName` to add one). The LR flag tile is Ivory, as in Figma (was Shade 5).

**15 November 2026, evening:** 13 types. New: `simple-list`, `lr-icon` (the flag tile without an action — **use `lr-icon-with-action` for the one with the button**) and `2-actions-on` (the card slides to reveal a Secondary action (star) and a Fate action (delete-03), each the full card height; `open` on `2-actions` does the same). `_Master Card` is published with modes Default (white, radius 18, shadow), Transparent (Ivory line) and Gray (Ivory fill, radius 14).

**10 November 2026:** new type `product` (picture, name, quantity).

**7 December 2026 (Figma re-read):** `top-icon` is 88 high: padding 12 / 18 and gap 20 between the icon and the text (was 92, padding 18, gap 12). Every other type re-measured and unchanged (78, Counter 80, Select 112, Requirement Item and Product 66).

## Props

| Prop | Type | Notes |
|---|---|---|
| `type` | `'select' \| 'default' \| 'with-icon' \| 'simple-list' \| 'with-action' \| 'icon-with-action' \| '2-actions' \| '2-actions-on' \| 'counter' \| 'lr-icon-with-action' \| 'lr-icon' \| 'icon-top' \| 'requirement-item' \| 'product'` | Figma Type; older names (`action-only`, `without-action`, `text-only`) still work |
| `selected, onSelect, selectLabel` | `boolean, fn, string` | Select: the ring |
| `idValue, idIcon, link` | `string \| false` | Select: the ID chip (default `student-card`) and the link chip (default the title) |
| `onApprove, onReject, approveLabel, rejectLabel` | `fn, string` | Select: the two buttons (Arabic names by default) |
| `open, actions, onMore` | `boolean, {icon,label,fate,onClick}[], fn` | `2-actions`: reveal the swipe actions |
| `title, description` | `string` | `notes-1-light` over `body-2-regular` (Counter swaps them) |
| `status` | `string` | Error chip under the text |
| `iconName` | `string` | Lead icon (24) or tile icon |
| `flag` | `node` | Tile content for LR Icon (flag) |
| `count` | `number` | Counter start value; minus is 40% at 0 |
| `action, actionIcon` | `string` | Secondary XS icon-only button |
| `decreaseLabel` | `string` |  |
| `image` | `string` |  |
| `increaseLabel` | `string` |  |
| `moreLabel` | `string` |  |
| `quantity` | `string` |  |

## Use

- Card: radius 18, padding 18, gap 12 (Requirement: 12 / 18).

## Don't

- Do not use for navigation lists; use DropdownItem.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# Page

Renders a template: an ordered list of sections (patterns) and the bottom bar. It mirrors the CMS page model, so the same JSON can drive the app, the CMS preview and decks.

**Figma source:** 🏠 Landing Experience V2 › CMS › Rawdah Landing (`18147:16034`, short; `18147:15994`, all sections). Read 9 November 2026.

## Props

| Prop | Type | Notes |
|---|---|---|
| `sections` | `PageSection[]` |  |
| `tabBar` | `object \| false` |  |
| `template` | `'rawdah-landing' \| 'rawdah-landing-full' \| PageTemplate` |  |
| `width` | `number` |  |

## Templates in this release

| Template | Sections (top to bottom) |
|---|---|
| `rawdah-landing` | featured-header · upcoming-requests · categories (products) · categories (faces) · cards-slider · guide · services-box · cards-list · bottom bar |
| `rawdah-landing-full` | featured-header · upcoming-requests · categories · cards-slider · cards-slider (grid) · category-chips · guide · playlist · bento-grid · services-box · list-side-by-side · cards-list · leaderboard · bottom bar |

The JSON is in `templates/rawdah-landing.json` and as `NDL.templates`.

## Section model

`{ "pattern": "<name>", "title": "…", "tag": "#…", "actionLabel": "…", "items": [ … ] }` — patterns: featured-header, upcoming-requests, categories, category-chips, cards-slider (`layout: row | grid`), playlist, list-side-by-side, leaderboard, guide (`variant: card | plain`), services-box, bento-grid, cards-list.

## Logic (composition rules)

- Order follows the render bands, top-down and never inverted (DESIGN.md › M9S): 1 ritual & safety · 2 commitment state · 3 journey step · 4 daily habit · 5 learning · 6 commercial. The header is the frame; hubs (P2) sit below every P1 section. Each section carries `band`, `placement` and `dna`; drop sections that are `withheld` for the person's mindset, outside their desire `states`, or `suppress: "sacred"` in a sacred window.
- The two Rawdah templates keep Figma's order, which inverts bands (known issue PT9); use the band order in DESIGN.md › M9P for production pages.
- One Leaderboard and one Bento Grid per page at most; never two horizontal rows of the same item type back to back.
- Every section has a reason to exist on this page; empty sections are removed, not shown empty.
- Images are content from Visual Assets; the template ships placeholders.
- Measure: section impressions → item taps → completed action (meaningful action), per section position.

## Native

iOS: one `ScrollView` + `LazyVStack` of section views keyed by `pattern`. Android: one `LazyColumn` with an item per section. Decode the same JSON on both.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# Pagination

Dots for carousels and stories. The current item is a short bar.

**Figma source:** 🧭 Navigation › Pagination (Direction Verticale / Horizontal × Darkmode) and `_Pagination item master` (Default, Status2).

**17 November 2026, evening — retaken from the updated Navigation file:** items are 4 × 4 Mist (`surface-04-mist`); the current one is 16 × 4 Smoke (`surface-05-smoke`); gap 8 horizontal, 4 vertical (4 × 16). Darkmode: Ivory items and a white current bar. Was 8 × 4 Gray items with a 38 bar.

## Props

| Prop | Type | Notes |
|---|---|---|
| `count` | `number` | Default 5 |
| `active` | `number` |  |
| `direction` | `'horizontal' \| 'vertical'` | Gap 8 horizontal, 4 vertical |
| `size` | `'default' \| 'sm'` | 4px or 3px |
| `white` | `boolean` | Figma Darkmode=On, on media and Ink |
| `progress` | `number` | 0–1. Fills the current bar, for stories |
| `label` | `string` | Accessible name, default «page n of m» in the page's language |

## Use

- Only the current item is longer; all others are dots.

## Don't

- Do not use for more than 7 pages.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# PaymentDetails

The order summary and the refund summary: a card that opens to a list of priced rows.

**Figma source:** 💸 Payment › Payment Details (Collapse Off / On × Type Price / Refund) on `_Payment Details Master` and `_Price` (Type Default / Total). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**5 December 2026 ([💸 Payment › Tickets Payment Details Master](https://www.figma.com/design/dDCL4mpAsg5Juht7XBAHEF/?node-id=72392-2124), Status × Discount):** new `type="tickets"`. Off: a centred Ivory pill «التفاصيل» with `arrow-down-01`. On: an Ivory card (radius 18, padding 12) with «التفاصيل» and `arrow-up-01` centred on top, the rows below (odd rows white capsules), the discount value in success green and «الإجمالي» in Body 1.

**17 November 2026, evening — rebuilt from Figma:** white card, radius 18, padding 26 / 18, 32 between the header and the rows. Header: the title (Body 1, 18); Price shows the total (riyal 20 + 20 Regular), Refund a 24 `file-block` icon and the status chip («جارٍ الاسترداد», Pending MD with hourglass); a Secondary XS icon-only button at the end opens and closes the card. Rows are `_Price`: 44 high, padding 12, radius full, label and value Body 2. **Odd rows (1st, 3rd, 5th…) are Ivory and even rows are clear**; the Total row (Body 1, 47 high) continues the pattern. A value can be an amount (riyal), text (with a copy button) or a chip. Refund ends with the warning hint and the policy link. The old ruled list (a separator line and a bold total) is gone.

## Props

| Prop | Type | Notes |
|---|---|---|
| `type` | `'price' \| 'refund' \| 'tickets'` | Default price |
| `title` | `string` | Default «ملخص الطلب» / «طلب الإلغاء» |
| `total` | `string` | Price: the header total, and the Total row unless `totalAmount` |
| `totalLabel, totalAmount` | `string` | The Total row; default «المجموع» |
| `lines` | `{label, amount?, value?, copy?, chip?, chipState?, chipIcon?, discount?}[]` | Rows, striped odd / even; a chip row takes its state (default pending) and icon (default hourglass) |
| `status` | `string \| false` | Refund: the status chip |
| `iconName` | `string` | Refund: the header icon |
| `open, onToggle, toggleLabel` | `boolean, fn, string` | Collapse On / Off; default open |
| `note, policyLabel, policyHref` | `string` | Refund: the warning hint |
| `discount, label` | `boolean, string` | Tickets: adds the sample discount row; the toggle's label |
| `actionIcon` | `string` | The toggle's DL icon, default `arrow-left-02` |
| `headerTotal` | `string` | Price: the amount in the header when it differs from `total` |

## Use

- Show what was paid, row by row, in the order of the invoice.

## Don't

- Do not add a separator line or a different total style; the stripes carry the rhythm.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# PlaylistCard

An audio or video series: face tile, one-line title, tag; the horizontal version adds a duration button.

**Figma source:** Playlist (Vertical On 165 × 214, Off 330 × 89) in 🃏 Cards › Partials (`mg7egvNbr2ciMP04Ig2XDl`). Read 9 November 2026.

## Props

| Prop | Type | Notes |
|---|---|---|
| `backColor` | `QuranColor` |  |
| `backImage` | `string` |  |
| `color` | `QuranColor` |  |
| `duration` | `string` |  |
| `group` | `boolean` |  |
| `href` | `string` |  |
| `image` | `string` |  |
| `onClick` | `() => void` |  |
| `onPlay` | `() => void` |  |
| `subtitle` | `string` |  |
| `title` | `string` |  |
| `vertical` | `boolean` |  |

## Anatomy

- Vertical: faces 150, gap 18, title `body-1-regular` one line with ellipsis, tag `notes-2-light` `text-note`
- Horizontal: faces 88 at the start, content with title, tag and Secondary XS button (play icon + duration), gap 18

## Logic

- Desire realm (Spiritual): listening is chosen, never pushed. The duration sets expectations (Motivation & Present Bias: small, known commitment).

## Don't

- Do not autoplay.
- Do not truncate the reciter name to less than one word.

## Native

Play opens the player; it is not a toggle inside the card.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# PlaylistRow

A row of vertical playlist cards.

**Figma source:** 🃏 Cards › Partials (`mg7egvNbr2ciMP04Ig2XDl`) › Playlist (402 × 314). Read 9 November 2026.

## Anatomy

- Row of PlaylistCard 165 × 214, gap 18, side padding 8

## Logic

- Spiritual desire: listening.
- Autonomy: nothing plays until tapped.
- Data: one CMS section = `{ pattern, title, tag?, actionLabel?, items[] }` (see Page).

## Don't

- Do not restyle the cards inside; configure them.
- Do not nest a pattern inside another pattern.

## Native

iOS: a `Section` in a `ScrollView`/`List` with a horizontal `ScrollView` + `LazyHStack` for rows. Android: a `LazyColumn` item with a `LazyRow` (contentPadding 8 dp, spacedBy 8 dp). Rows snap to items.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# PrayCard

A selectable day card for Rawdah and prayer bookings, with gender availability.

**Figma source:** 🪁 Booking Experience › 📅 Date & Time › Pray Card (Status Selected / Active / Disabled). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**5 December 2026 (rebuilt from [🪁 Booking Experience › 📅 Date & Time › Pray Card](https://www.figma.com/design/ozi4A2gUbVXbzbUJ3MF4uU/?node-id=72212-11936); 📅 Date & Time is a deprecated backup):** the card is now a 40 pill (radius 54, padding 8 / 12 / 8 / 8, gap 8): `sunrise` 20 and the day in Body 2 Light at the start, the men's and women's icons (`man`, `woman` 16, were `muslim` / `hijab`) in a 40 × 24 capsule at the end. Three states: Active (Ivory, white capsule), Selected (shade 6, 1 Illumination line, `text-link`, an Illumination capsule with white icons and a 1.5 shade 6 ring) and **Disabled** (new: white, 1 Ivory line, the day alone in `text-note` at 60%).

**17 November 2026:** as Figma, the card holds one icon (sunrise, 24), the day in Body 1 Light and the men's and women's icons (16) — nothing else. The extra «رجال / نساء» text line is gone: it repeated what the icons say. `note` is now spoken only (added to the label). Off: Ivory, padding 26, title `text-subtle`; On: Shade 6, 1.5 Illumination line, padding 18, title `text-link`.

## Props

| Prop | Type | Notes |
|---|---|---|
| `status` | `'active' \| 'selected' \| 'disabled'` | Figma's Status; default `active` |
| `selected` | `boolean` | Same as `status="selected"` |
| `title` | `string` | The day |
| `note` | `string` | Spoken only |
| `iconName` | `string` | Default sunrise (20) |
| `icon` | `boolean` | `false` hides it |
| `gender` | `'both' \| 'male' \| 'female' \| 'none'` | Men's and women's icons |
| `genderLabel` | `string` | Spoken gender note |
| `onClick` | `() => void` | Called when the card is tapped |

## Use

- Use for Rawdah visit days.

## Don't

- Do not add a text tag for gender: the icons carry it.
- Do not use for general dates; use DayTab.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# PrayerLiveActivity

The lock-screen live activity for prayer times.

**Figma source:** 🛎️ Notifications › LiveActivity, DynamicIsland (Compact, Minimal, Expanded) for Prayer time, Athkar and Quran; Prayer Time Animation. Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

## Props

| Prop | Type | Notes |
|---|---|---|
| `now` | `string` |  |
| `sub` | `string` |  |
| `prayer` | `string` |  |
| `times` | `[name, time][]` |  |
| `current` | `number` |  |
| `label` | `string` | Accessible name of the card |

## Use

- Uses fixed Kiswah black in every theme, like the system surface.

## Don't

- No countdown pressure; informative only.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# PriceOptions

The price block of a product card: "from", the price and the cart control.

**Figma source:** [🃏 Cards › Price Options](https://www.figma.com/design/mg7egvNbr2ciMP04Ig2XDl/?node-id=2402-18252) (Vertical False / True · Show Price, Show Add To Cart, Show CTA, Discount). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**19 November 2026 (the DL Advisor's comments on the design system page):** the old price comes before the tag, the component hugs its content, and only Figma's variants are offered.

**18 November 2026 (review comments of 17 Nov):** in Vertical=True the Add to Cart CTA hugs its content and sits at the start (right in Arabic), under the price, as Figma's Bottom frame does. In the discount row the struck-through earlier price comes first (right in Arabic), then the «خصم 25%» pill. The preview shows only Figma's variants: Horizontal and Vertical, each with and without Discount; the Notify me and Buy cases are gone, since Figma only puts the cart icon here.

**17 November 2026:** four booleans. Discount adds a row under the price: a pill (`خصم 25%`, 10, padding 2 / 8, full radius, `alerts-surface-error` with `alerts-text-error`) and the earlier price struck through (12, `alerts-text-error`), 8 apart; price and discount stack 4 apart. Show CTA adds a Secondary XS icon-only button beside the cart control. Figma binds the pill to Foundation's `Buttons/Surface/Error` and `Buttons/Text/Error`, which have no DL token; their values equal the alert error tokens (F97).

## Props

| Prop | Type | Notes |
|---|---|---|
| `price` | `string` | Digits 0–9 |
| `fromLabel` | `string \| false` | "ابتداءً من"; pass `false` when the price is fixed |
| `vertical` | `boolean` | Stacked, for grid cards |
| `cart` | `AddToCartStatus \| false` | The control; `false` hides it |
| `cartProps` | `Partial<AddToCartCTAProps>` |  |
| `showPrice` | `boolean` | Figma Show Price; false hides the from label and the price |
| `discount` | `string` | Figma Discount: the pill text |
| `oldPrice` | `string` | The earlier price, struck through |
| `cta, ctaIcon, ctaLabel, onCta` | `boolean, string, string, fn` | Figma Show CTA. Off by default in code: Figma gives it no purpose and K9 allows one control (F98) |

## Use

- Show "from" only when the price really varies.
- The price is the full price: taxes and fees included, or said beside it.

## Don't

- No struck-through price without a real earlier price: the old price is what was actually charged, and the offer has a real end.
- No discount on Udhiya, Hady or any act of worship (M4), and never paired with urgency.
- No second control beside the cart control (K9).

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# ProductTile

A white product-category tile with a 3D product picture and a label, for the store.

**Figma source:** Product Category (Status 3D) in 🏠 Landing Experience V2 › CMS (`9qmiMkJqcEMFY8vbxhcP6r`). Read 9 November 2026.

## Props

| Prop | Type | Notes |
|---|---|---|
| `href` | `string` |  |
| `iconName` | `string` |  |
| `image` | `string` |  |
| `label` | `string` |  |
| `onClick` | `() => void` |  |

## Anatomy

- 124 × 138, white, radius 18, Glass/Full; padding 18/8, gap 10
- Picture 86 × 72 (contain); label `body-2-light` `text-heading`

## Logic

- Desire → intent bridge (Emotional realm: gifts, Zamzam, dates for family). Show the product, not a generic icon.

## Don't

- Do not show prices here; prices belong on the product card.

## Native

Pass the product image from Visual Assets; the code shows a basket icon when none is given.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# ProgressRing

A small ring showing progress through a form or steps, with an optional title.

**Figma source:** [🧭 Navigation › Progress](https://www.figma.com/design/7qHX6LqdotAU59Jr5UIsfw/?node-id=2402-18252) on `_Form Progress Indicator` (Status P20, P40, P60, P80, P100 · Show Check Mark) and `_Master Progress Indicator`.

**17 November 2026, rebuilt to Figma:** 44 square. A 1.14 `surface-03-pearl` ring; the progress is a 7.4 `surface-illumination` band (Figma: inner radius 64%) that starts at 6 o'clock and runs clockwise, with round ends. A 5 `surface-shade-3` dot sits in the band's start cap. The count is `notes-2-regular` in `text-content`. At 100% the circle fills with Illumination and a 28 `tick-02` in `surface-shade-6` replaces the count (Show Check Mark). Until today code drew a 3 stroke from 12 o'clock.

## Props

| Prop | Type | Notes |
|---|---|---|
| `value` | `number` | 0–1 |
| `step, steps` | `number` | Sets the value and the count «2/4» (`steps` default 4) |
| `text` | `string` | Overrides the count |
| `check` | `boolean` | Show Check Mark at 100% (default true) |
| `title, subtitle` | `string` | `body-2-regular` and `notes-2-light`, 12 from the ring (Figma Progress) |
| `label` | `string` | Accessible name |

## Use

- Steps of a form or a booking: the count names the step, the band shows how far.
- The ring stays clockwise in Arabic and English.

## Don't

- Do not use for loading; use the loading state of Button or CircularProgress.

## Native

iOS: a `Circle().trim(from:to:)` with `StrokeStyle(lineWidth: 7.4, lineCap: .round)`, rotated so 0 sits at 6 o'clock, over a 1.14 track; a 5 pt dot at the start. Android: `Canvas` `drawArc(startAngle = 90f, sweepAngle = 360f * v, useCenter = false, style = Stroke(7.4.dp, cap = StrokeCap.Round))`.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.

**17 November 2026, 20:55:** with a `title`, the title and subtitle come first, at the reading start, 4 in, and the ring 12 after them, as 🧭 Navigation › Progress (RTL=On) draws it; the title is `text-heading`.


---

# QRCodeStatus

A QR code with default, used, expired, blurred, cancelled and error states.

**Figma source:** 🪁 Booking Experience › 🏖️ Tickets and Reservation › QR Code Status, QR Code (Normal, Priority, Child, Premium). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**5 December 2026:** the 🏖️ Travel file is now [🪁 Booking Experience](https://www.figma.com/design/ozi4A2gUbVXbzbUJ3MF4uU/?node-id=70393-17066) (same file, renamed); its parts live on the 🏖️ Tickets and Reservation page. No change to this component.

**15 November 2026, evening:** follows QR Code Status (200 × 200, radius 14; unpublished edits in 🏖️ Travel). Default shows the Nusuk logo in the centre. Every other state blurs the whole code (layer blur 22): Blurred nothing else; Used a Success MD chip «مستخدمة» with tick-double-02; Expired a Default MD chip «انتهت» with calendar-remove-02; Cancelled an Error MD chip «مُلغاة»; Error a Primary SM button «تحديث» with exchange-01 (`onRetry`). The old overlay text and alert icon are gone.

**17 November 2026:** the code art now follows Figma: a 25-module dot code (round modules), solid rounded finder squares top right and bottom left, a dot top left, and the Nusuk mark in a clear centre. The art is decorative; pass `src` with a real code image for production.

## Props

| Prop | Type | Notes |
|---|---|---|
| `status` | `'default' \| 'used' \| 'expired' \| 'blurred' \| 'cancelled' \| 'error'` |  |
| `label` | `string` |  |
| `ariaLabel` | `string` |  |
| `retryLabel, onRetry` | `string, fn` | Error: the refresh button |
| `logo` | `boolean` | Default: the Nusuk logo in the centre |
| `src` | `string` | A real code image in place of the art |

## Use

- Blur until the person taps, in public places.

## Don't

- Do not show a usable code on an expired permit.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# QuoteWidget

A short supplication or quote on a white card, with its source and a gold tag. New in the DL on 24 November 2026.

**Figma source:** [🃏 Cards › Quote Widget](https://www.figma.com/design/mg7egvNbr2ciMP04Ig2XDl/?node-id=70337-6095) (243 × 224).

## Anatomy

White, radius 18, padding 26 / 18, items 12 apart, Glass/Full. `quote-up` 24 in gold; the text in **29LT Idris** 24 (line 120%); the source in Notes 2 (12); a Gold XS chip.

## Props

| Prop | Type | Notes |
|---|---|---|
| `text` | `string` | The quote, exactly as the approved source writes it |
| `source` | `string \| false` | Default «دعاء» |
| `tag`, `tagState` | `string \| false`, chip state | Default «دعاء», gold |

## Use

- Quran and hadith text only from the approved translation databases; never paraphrase.

## Known issues

- 29LT Idris is not a DL font token; the card falls back to IBM Plex Sans Arabic where the font is not loaded.


---

# Radio

Choose exactly one option from a short visible list.

**Figma source:** 📻 Switches, Checkbox and Radio › Radio (Status × Size). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**19 November 2026 (the DL Advisor's comments on the design system page):** 8 between the ring and its label at every size; the ring aligns with the top of the label's first line; LR is 24. The preview is a Status × Size matrix, right to left by default.

**14 November 2026 (read from Figma):** 18 / 18 / 24 (`control-radio-*`). Off `surface-04-mist`; on `surface-illumination` (gold; was Ink). The centre is a white rounded square 10 × 10 (13 × 13 at LR), radius 4, with the avatar shadow, in both states (code drew a smaller circle when on). Disabled: `surface-03-pearl` with an Ivory centre, Mist when chosen. Error: solid `alerts-surface-solid-error`. New `size` prop: `sm` (default), `md`, `lr`.

## Props

| Prop | Type | Notes |
|---|---|---|
| `checked` | `boolean` |  |
| `label` | `text` |  |
| `ariaLabel` | `string` | The name when there is no visible label |
| `status` | `'default' \| 'error' \| 'disabled'` |  |
| `size` | `'sm' \| 'md' \| 'lr'` | Figma Size; `sm` is the default |
| `onChange` | `() => void` |  |

## Use

- Two to six options. More than six: use a Dropdown list sheet.
- The control is 16–27 high and carries tap padding to 48 × 48. Stack them in rows at least 48 high.

## Don't

- Do not use a radio for on/off.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# RatingBar

A star rating in half steps, alone or with its value and count; or a 1–5 star input.

**Figma source:** [⭐️ Rating & CSAT › Rating Bar](https://www.figma.com/design/aBwaxX7ipeurOVoQXNC2Kl?node-id=76392-4805) (Rating Unrated, 0.5 … 5) on [`_Star`](https://www.figma.com/design/aBwaxX7ipeurOVoQXNC2Kl?node-id=76392-4828) (Full, Half, Half/RTL, Empty), and [Ratings](https://www.figma.com/design/aBwaxX7ipeurOVoQXNC2Kl?node-id=76479-1128) (Status Box, Mini, Standard · Reviews). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**17 November 2026: rebuilt to Figma.** Solid stars in `icons-longing` on `surface-03-pearl` (code had outlines 14 apart in Illumination and Mist), half stars, the three Ratings and the input of the Customer Feedback Bottom Sheet.

## Figma

- Stars touch (gap 0): 16 in Ratings Standard and Mini, 20 in Box, 24 in the feedback sheet. A half star is gold on the reading-start side (`_Star` Half/RTL in Arabic).
- Standard: the value `notes-1-regular`, the bar 4 after. Mini: the value `notes-2-regular`, one star, «(335)» `notes-2-light`. Box: a 20 star and the value `body-1-regular`, the count line `notes-2-light` under it.
- Figma's Box reads «%s تقييم» beside a separate number; code writes one string with the Arabic plural forms: «234 تقييمًا», «3 تقييمات», «100 تقييم» (F78).

## Props

| Prop | Type | Notes |
|---|---|---|
| `value` | `number` | 0–5; stars round to the nearest half, the number shows one decimal |
| `label` | `string` | Accessible name; default «4.5 من 5», with the count when shown |
| `variant` | `'bar' \| 'standard' \| 'mini' \| 'box'` | Default `bar` (stars only) |
| `size` | `number` | Star size in px |
| `count` | `number` | Number of ratings (Reviews) |
| `showCount` | `boolean` | Default true when `count` is given |
| `onChange` | `(value: number) => void` | Makes it an input: five radios «1 من 5» … «5 من 5» |

## Use

- Show the average with the count (review summary standard).
- As an input, each star is a 48 target (stars 24 apart): Figma's 24 targets touch (F81).

## Don't

- Never rate worship or the ibadah itself.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# ReasonSelection

Pick one reason from a short list; the last one, «أسباب أخرى», opens a text box.

**Figma source:** [‼️ Status Handlers › Reason Selection](https://www.figma.com/design/9yOrGPTn04ZTx3uiDZ5d9o?node-id=68392-32655) (Others On, Off) on [`_Reason Selection Master`](https://www.figma.com/design/9yOrGPTn04ZTx3uiDZ5d9o?node-id=68392-32618). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

## Figma

Dropdown item rows (Text Only, Radio) drawn as white cards: radius 18, padding 18, a 1 px Pearl line, Shadow/XS as drawn, 8 apart; the chosen row shows the 24 gold check. Others On adds the Text Area «اكتب هنا» 12 below. Figma's four reasons are a booking cancellation's: «ظرف صحي أو طارئ», «خطأ في اختيار التاريخ أو الوقت», «تغيير في خطة الزيارة», «أسباب أخرى».

## Props

| Prop | Type | Notes |
|---|---|---|
| `reasons` | `string[]` | Default Figma's four |
| `value` | `number` | The index picked |
| `onChange` | `(index: number) => void` | |
| `otherIndex` | `number` | The reason that opens the text box; default the last |
| `label` | `string` | Name of the group; default «السبب» |
| `placeholder` | `string` | Default «اكتب هنا» |
| `textLabel` | `string` | Name of the text box; default the reason's text |
| `text` | `string` | |
| `maxLength` | `number` | |

## Use

- Put it in a BottomSheet before a cancellation or a refund, with the action below it.
- Keep the list short (three to five) and in the person's words.

## Don't

- Do not make a reason required when the action does not need it.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# RequestCard

A booking in "My bookings": what it is, its status, when, and who it is for. Every Figma type is a preset you can override.

**Figma source:** 🃏 Cards › Request Cards (12 types) on `_Request Card Master` (Active, Empty State), with Request Card Status (46). Read 8 November 2026, re-read 17:20.

**5 December 2026 ([🃏 Cards › Request Cards](https://www.figma.com/design/mg7egvNbr2ciMP04Ig2XDl/?node-id=69244-4281), 13 types, re-read):** every card now opens with one header row: the service as a **Default MD chip without a background** (its icon, then its name: «العمرة», «الروضة», «عربات العمرة», «التحلل», «القطار», «الطيران», «الفنادق», «متحف %s», «سوق نٌسك», «باقات العمرة الاقتصادية» with `ticket-star`, «حجز باقة الحج 1448 هـ») at the start and the status chip at the end. The «upcoming» line (`upcoming`) and the separate service line are gone. New type **Hateem** («الصلاة في حجر إسماعيل», `sujood`). Umrah Package reads «من أبها إلى المدينة ومكة» with take-off and landing days; Hajj's company sample is «شركة نسك الحج»; Ticket's footer «%s تذكرة».

**10 November 2026:** 11 types. `sim` left Figma and is deprecated.

**7 December 2026 (Figma re-read):** an active card's vertical padding is 20 (was 26); sides 18, gap 18. Heights now match Figma: 179 (Hajj 177, Umrah Package 221, Marketplace 170 to 171). The empty state keeps 26. This differs from the general card padding rule (26 / 18): open question Q-D50.

## Props

| Prop | Type | Notes |
|---|---|---|
| `type` | `'hajj' \| 'umrah' \| 'umrah-package' \| 'rawdah' \| 'hateem' \| 'electric-cart' \| 'hair-cut' \| 'hhr' \| 'flight' \| 'hotel' \| 'ticket' \| 'sim' \| 'marketplace'` | Loads the Figma content for that type |
| `tag, tagIcon` | `string` | The service chip at the start of the header (Default MD, no background). `upcoming` is no longer drawn (5 Dec 2026) |
| `status, service` | `string` | The status chip at the end of the header; `service` is used as the chip label when `tag` is not given |
| `title, category, city` | `string` | Package title block (Hajj) |
| `route` | `{ label, text, icons?, flag? }[]` | Umrah Package route pills |
| `date, time` | `[label, value, icon?]` | Two slots, `headline-2-regular`; `range` swaps the divider for a chevron (Hotel) |
| `order, people` | `…` | Marketplace order line |
| `footer, footIcon, forName, entities` | `…` | Bottom row with the open button |
| `notice` | `string` | Alert NoticeBar at the end |
| `empty` | `{ icon, label, action }` | Empty State variant |
| `openLabel` | `string` |  |
| `range` | `boolean` |  |
| `tagState` | `string` | Chip state, default `default` |
| `upcoming` | `string` | No longer drawn (5 Dec 2026); still accepted so older calls keep working |

## Use

- Card: radius 18, padding 26 / 18, gap 18.
- Avatars inside the card carry a white inside ring: 1.5px on the 24px footer avatar, 1.4px on the 38px order avatars (Figma, 8 Nov afternoon).
- Order avatars (Marketplace) are Positive: Ivory `+2`, then pictures.

## Don't

- Do not put more than one notice on a card.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# ReviewCard

One person's review: who, what they said, their rating and when.

**Figma source:** [⭐️ Rating & CSAT › Product Review Card](https://www.figma.com/design/aBwaxX7ipeurOVoQXNC2Kl?node-id=76404-3197) (published). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

## Figma

A white card, radius 18, padding 18, 12 apart, Shadow/XS as drawn. Avatar SM (42) with a 1.5 white ring at the start; the name `notes-1-regular` and the review `body-2-light` (`text-content`), 4 apart; under them Ratings Mini without the count and the date `notes-2-light` in `text-note`.

Figma's sample says «مياه زمزم», «نُسك» and «22 Jun 2025» in Arabic; the preview uses «ماء زمزم», «نسك» and «22 يونيو 2025» (F82).

## Props

| Prop | Type | Notes |
|---|---|---|
| `name` | `string` | |
| `children` | `node` | The review |
| `text` | `string` | Same as `children` |
| `rating` | `number` | 0–5 |
| `date` | `string` | As the reader writes dates: «22 يونيو 2025» |
| `dateTime` | `string` | Machine date for `<time>` |
| `avatar` | `string` | Photo URL |
| `initials` | `string` | Default the name's first letter |

## Use

- Show the person's words as written; never edit a review's meaning.

## Don't

- Do not invent reviews or show one without the person's consent.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# ReviewSummary

The overall rating with the faces of a few reviewers.

**Figma source:** [⭐️ Rating & CSAT › Total Review Card](https://www.figma.com/design/aBwaxX7ipeurOVoQXNC2Kl?node-id=76427-1177) (published). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**5 December 2026 ([⭐️ Rating & CSAT › Total Review Card](https://www.figma.com/design/aBwaxX7ipeurOVoQXNC2Kl/?node-id=76427-1177)):** the avatars are plain: Ivory circles with a white ring, the «+N» bubble the same (no Ink line, no Quran colours); `colors` brings the colours back.

## Figma

A white card, radius 18, padding 18, Shadow/XS as drawn: Group Users (38 avatars overlapping by 15, the remaining count first) at the start, Ratings Standard (value and bar) at the end.

## Props

| Prop | Type | Notes |
|---|---|---|
| `value` | `number` | 0–5 |
| `count` | `number` | Number of ratings, shown as «(335)» |
| `people` | `AvatarGroup people` | Initials or `{ src }` |
| `max` | `number` | Default 4 |
| `more` | `string` | For example «+2» |
| `colors` | `boolean` | Default `false` (Figma's plain avatars) |

## Use

- Put it above the review list; it opens the list.

## Don't

- Do not show faces of people who did not agree to it.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# Ribbon

The corner ribbon that marks one result, such as the cheapest flight.

**Figma source:** 🪁 Booking Experience › 🏖️ Tickets and Reservation › Ribbon/On. Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**5 December 2026:** the 🏖️ Travel file is now [🪁 Booking Experience](https://www.figma.com/design/ozi4A2gUbVXbzbUJ3MF4uU/?node-id=70393-17066) (same file, renamed); its parts live on the 🏖️ Tickets and Reservation page. No change to this component.

**17 November 2026:** 65 × 25, radius 22, padding 4/18, Notes 2 white on the solid success green.

## Props

| Prop | Type | Notes |
|---|---|---|
| `children / label` | `string` | Default «الارخص» |

## Use

- Use on one result at a time.

## Don't

- Do not use it for advertising.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# SectionError

A block inside a page that failed to load, with a retry. The page around it keeps working.

**Figma source:** [‼️ Status Handlers › Section Error](https://www.figma.com/design/9yOrGPTn04ZTx3uiDZ5d9o?node-id=68545-4963) (published). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

## Figma

A white card, radius 18, padding 18, Shadow/SM as drawn: a 20 `alert-circle` over the message (`notes-1-regular`, Alerts/Text/Default), 12 apart, then a Secondary XS «إعادة المحاولة» 18 below.

## Props

| Prop | Type | Notes |
|---|---|---|
| `children` | `node` | The message; default «تعذّر تحميل هذا القسم.» |
| `message` | `string` | Same as `children` |
| `iconName` | `string` | Default `alert-circle` |
| `action` | `string \| false` | The button; default «إعادة المحاولة»; false hides it |
| `onRetry` | `() => void` | |

## Use

- Name what failed: «تعذّر تحميل أوقات الصلاة.»
- Use it for one section; when the whole page fails, use EmptyState full page.

## Don't

- Do not blame the person or show an error code.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# SectionHeader

Titles for heroes, sections, legends and grouped lists, with an optional tag, action, picker or people.

**Figma source:** 🔌 Misc › Headers. Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**19 November 2026 (re-read from [🔌 Misc › Headers](https://www.figma.com/design/ZpduRx4IDZO8eLHTq9nXbj/?node-id=2402-18252)):** the end slot shows the **NusukBot** (`location`: Makkah or Madina) unless `right` replaces it (`false` hides it). New levels: `complex-headline` (the headline with a `count` chip) and `family` (the people with a user-edit avatar at the end, `edit`, `editLabel`). `cta: false` hides the CTA icon button, `separator: false` the legend's rule, and `actions` replaces the complex pick button. SectionTitle maps its hero, legend, complex, complex-headline and family variants to this component.

**17 November 2026, evening — re-read:** Headers has 14 locations, but 7 sit at 10% opacity in Figma (XL Header, Seperate Icon, Widget Header, Simple Title, XS Legend, Section Title With Devider, Filter / Search); they are retired and not built. The 7 live ones:

| `level` | Figma location | Anatomy |
|---|---|---|
| `hero` | 01 Hero | padding 48 / 18 / 26; title Headline 1 (24), description Notes 1, gap 12 |
| `section` | 02 Section Title | padding 32 / 18 / 18; title Body 1 (18); a Notes 2 tag and a Secondary XS icon-only button (arrow-left-02), 8 apart |
| `section-centered` | 02 Section Title / Centered | padding 26 / 18 / 18; title over the tag + button, centred, gap 12 |
| `collapse` | 03 Collaps | padding 26 / 18 / 18; title Body 2 (16) and an XS chevron |
| `legend` | 04 Legend | padding 26 / 18 / 18; title Notes 1 `text-subtle`, a Pearl rule, an XS arrow |
| `complex` | 05 Complex | padding 32 / 18 / 18; the Nusuk mark (38), overline Notes 1 + title Headline 2 (20), and a «القدوم من» picker (Secondary XS with leading chevron) |
| `family` | 06 Family | padding 26 / 18 / 18; «أنت و» + avatars (38, +2), an XS chevron |

Old values still work: `xl` → `hero`, `simple` → `section`, `divider` → `legend`.

## Props

| Prop | Type | Notes |
|---|---|---|
| `level` | `'hero' \| 'section' \| 'section-centered' \| 'collapse' \| 'legend' \| 'complex' \| 'family'` |  |
| `title` | `string` |  |
| `description` | `string` | `hero` |
| `tag` | `string` | `section`, `section-centered` (e.g. «#المحتوى») |
| `actionIcon, actionLabel, onAction` | `string, string, fn` | The XS button; `onAction: false` hides it |
| `open, toggleLabel` | `boolean, string` | `collapse`, `family` |
| `overline, pick, pickLabel, onPick, iconName, mark` | `…` | `complex` |
| `people, more` | `string[], string` | `family` |
| `as` | `string` | Heading tag; default h1 for hero, h2 otherwise |
| `action, divider` | `string, boolean` | Older names: `action` is `tag`, `divider` is `level: 'legend'` |
| `right` | node or `false` | The end slot; `false` hides it. Default: the NusukBot (19 November 2026, 🔌 Misc › Headers) |
| `location` | `'makkah' \| 'madina'` | The NusukBot drawn in the end slot |
| `cta` | `boolean` | `false` hides the CTA icon button |
| `separator` | `boolean` | Legend: `false` hides the rule |
| `actions` | node | Complex: replaces the pick button |
| `count` | `string \| number` | Complex headline: a chip after the headline |
| `edit` / `editLabel` | `boolean` / `string` | Family: `false` hides the user-edit avatar; its name, default «تعديل» |

## Use

- One hero per screen. Section titles name what the section is for.

## Don't

- Do not skip heading levels.
- Do not use the retired (10%) locations.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# SectionTitle

The header every section starts with: a title, an optional tag (#المحتوى) or action label (عرض الكل), and the glass arrow that opens the full list.

**Figma source:** [🔌 Misc › Headers](https://www.figma.com/design/ZpduRx4IDZO8eLHTq9nXbj/?node-id=2402-18252) (Location 02 Section Title, 02 Section Title / Centered, 03 Collaps · Actions slot). Read 9 November 2026; re-read 17 November 2026.

**19 November 2026:** the hero, legend, complex, complex-headline and family variants render through SectionHeader (with the NusukBot and the new props); section, centred and collapse are drawn here. `level` is accepted as an older name for `variant`.

**17 November 2026:** 02 Section Title is now 32 top, 18 sides and bottom (Space/XL, Space/NR; it was 48 / 18 / 26), so every pattern header is 24 shorter. New Location **02 Section Title / Centered** (`variant="centered"`): the title centred over the Actions slot, 12 apart, 26 / 18 / 18. The tag and arrow now sit in Figma's **Actions** slot; pass `actions` to put other content there.

## Props

| Prop | Type | Notes |
|---|---|---|
| `action` | `boolean` |  |
| `actions` | `node` | Figma's Actions slot; replaces the tag and the arrow |
| `actionIcon` | `string` |  |
| `actionLabel` | `string` |  |
| `as` | `'h2' \| 'h3'` |  |
| `onAction` | `() => void` |  |
| `tag` | `string` |  |
| `tight` | `boolean` |  |
| `title` | `string` |  |
| `variant` | `'section' \| 'collapse' \| 'centered'` |  |
| `level` | `string` | Older name for `variant`; hero, legend, complex, complex-headline and family render through SectionHeader |
| `ariaLabel` | `string` | Name of the action button when there is no `actionLabel` |

## Anatomy

- 02 Section Title: padding 32 top, 18 sides and bottom (17 November 2026; was 48 / 18 / 26), gap 18; title `body-1-regular` `text-heading`, one line
- Slot: tag or action label `notes-2-light` + Secondary XS icon-only `arrow-left-02`, gap 8
- 02 Section Title / Centered: column, centred, gap 12, padding 26 / 18 / 18; title `body-1-regular`, the slot under it
- 03 Collaps (inside a card): padding 32 top, 18 bottom, no sides; title `body-2-regular`

## Logic

- Functional (navigation). The arrow means "see all"; when there is nothing more, pass `action={false}` (Cards List does this by default).
- Tag names the content stream (#المحتوى, #الصوتيات) so people know where "see all" leads.

## Don't

- Do not put two arrows in one section.
- Do not use a section title without content under it.

## Native

iOS: a `Section` header view; Android: a `LazyColumn` sticky-less header item. The arrow is a 26 pt control: give it a 44/48 hit area.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# SelectCard

A large selectable card for choosing a journey type or package.

**Figma source:** 📻 Switches › Select Card (Active, Selected, Disabled). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**18 November 2026 (Golf Carts review, GC-R12):** no radio. The selected state alone shows the choice. A prototype built from the older standalone DL skill drew one; the coded card here never does.

**14 November 2026 (read from Figma; the set lives in 📻 Switches):** radius 18 (`radius-md`; was 12), padding and gap 18. Active: `surface-02-ivory` with a 1 px `surface-03-pearl` line. Selected: `surface-shade-5` with a 1 px `surface-illumination` line (was shade 6 with a 1.5 Longing line). Disabled: content at 70%, the description in `text-note`, gap 20 and the soft avatar shadow (was the whole card at 38%). The top row holds the icon only; the radio code drew there is not in Figma and was removed. 

**16 November 2026 (re-read in [📻 Selections & Switches › Select Card](https://www.figma.com/design/zhcTb4a0XbF3YeYF9XI6zw)):** radius 14 (`radius-s`; was 18). Active is `surface-01-white` with a 1 px `surface-02-ivory` line and the OS shadow (−2 / 0 / 2 at 5%, plus a 0.5 spread; no token, F53). Selected stays `surface-shade-5` with a 1 px `surface-illumination` line. Disabled is `surface-02-ivory` with a 1 px `surface-03-pearl` line, full opacity, the description in `text-note`, gap 20. Type follows Figma (Q-D02 answered *keep it*): title 14 (`notes-1-regular`, `text-content`), description 16 (`body-2-regular`, `text-heading`).

**17 November 2026, 22:15 (⚙️ Foundation › Shadow/OS):** the card's Shadows layer is the OS shadow, three drops (−2 0 2, 2 0 2, 0 0 1 spread 0.5, Graphite 5%). Code drew two of them in Ink; it now uses `shadow-os` on every state, and Active adds `Shadow/XS` as the master does. Known issue F112.

## Props

| Prop | Type | Notes |
|---|---|---|
| `status` | `'active' \| 'selected' \| 'disabled'` |  |
| `title` | `string` |  |
| `description` | `string` |  |
| `iconName` | `string` |  |
| `onClick` | `() => void` |  |

## Use

- Use when each option needs a line of explanation.

## Don't

- Do not mix Select Cards and radios in one question.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# ServicesBox

A tinted box with a 4-column grid of service tiles.

**Figma source:** 🃏 Cards › Partials (`mg7egvNbr2ciMP04Ig2XDl`) › Services Box (402 × 354). Read 9 November 2026.

## Anatomy

- Top padding 48, side 8; box Teal shade + white conic light, radius 18, Glass/Full, padding 0/18/26
- Collaps header; grid 4 columns, gap 4, CategoryTile SM 85 × 100

## Logic

- Functional intent: the services of this place.
- A stage hub (P2): 4–8 services of the current phase; membership changes with the phase. A service relevant in every phase belongs in navigation (DESIGN.md › M9S).
- Data: one CMS section = `{ pattern, title, tag?, actionLabel?, items[] }` (see Page).

## Don't

- Do not restyle the cards inside; configure them.
- Do not nest a pattern inside another pattern.

## Native

iOS: a `Section` in a `ScrollView`/`List` with a horizontal `ScrollView` + `LazyHStack` for rows. Android: a `LazyColumn` item with a `LazyRow` (contentPadding 8 dp, spacedBy 8 dp). Rows snap to items.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# SoundPlayer

Audio player for Quran recitation, lessons and Athkar.

**Figma source:** 🎥 Media › Sound Player (Full, Mini, Speed), Player Icons, Video, Image Gallery, Single Item. **14 November 2026, night:** the Sound Player set is gone from 🎥 Media; the player is now a frame inside two new screen components, `Sound Player Screen / Quran` and `/ Others` (edits not published). This card stays as the last published Sound Player until those screens are published, then it is rebuilt to them (known issue F41). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

## Props

| Prop | Type | Notes |
|---|---|---|
| `title` | `string` |  |
| `subtitle` | `string` | Reciter |
| `progress` | `number` | 0–1 |
| `playing` | `boolean` |  |
| `duration` | `string` |  |
| `elapsed` | `string` |  |
| `label` | `string` | Accessible name of the player |

## Use

- Remember position; resume where the person stopped.

## Don't

- No autoplay of the next item without consent.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# StartJourney

The entry widget that starts a Hajj, Umrah or Rawdah journey.

**Figma source:** 🎫 Widgets › Start Journey (SM, LR, XS), Start Journey Animated, Manasek, Try Nusuk AI. Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

## Props

| Prop | Type | Notes |
|---|---|---|
| `size` | `'sm' \| 'xs' \| 'lr'` | `sm` (default): Start Journey Animated, one card; `xs`: three tiles; `lr`: a section title over three cards |
| `journey` | `'umrah' \| 'hajj' \| 'rawdah'` | SM: the journey the card names, default `umrah` |
| `items` | `{ k, icon, label? }[]` | Default Umrah (`umrah`), Hajj (`hajj-service-solid`), the Rawdah (`rawdah`); labels from the strings: عمرة، حج، الروضة الشريفة |
| `title` | `string` | SM: replaces «ابدأ رحلة»; LR: the section title, default «ابدأ رحلة جديدة» |
| `onSelect` | `(k) => void` | Called with the journey's key |
| `onMore`, `moreLabel` | | LR: the section's Secondary XS icon button |
| `iconName` | `string` | @deprecated |
| `subtitle` | `string` | @deprecated before 14 Nov 2026 (the Ink card) |

## Figma (read 14 November 2026)

- **SM** (Start Journey Animated, Status Umrah, Haj, Rawdah): 80 tall, padding 18, gap 12, radius 18, a `surface-01-white` to `surface-white-shine` gradient and `shadow-xs`. «ابدأ رحلة» and the journey word with its 24 icon in `headline-2-light`; a Secondary SM icon-only button with `arrow-left-02` at the end. Figma swaps the word between the journeys; code shows the one you pass.
- **XS**: three 80 × 80 tiles, a 24 icon centred in a 60 square (radius 12, no fill) over a `body-2-light` label.
- **LR**: Headers › 02 Section Title (`body-1-regular`, a Secondary XS icon button) over three cards 92 tall: padding 18, gap 12, radius 18, the same gradient and shadow; icon 24 (Umrah in `icons-longing`, the others `icons-black`), label `body-1-light`.
- Until 14 November code drew an Ink card with a gold icon tile; Figma has not had that card since the Widgets update.
- Figma: the button inside SM is still the pre-4-November CTA (`Light=Off`, 68 × 38); swap it to CTA / Secondary / SM / Icon Only (questions list).

## Use

- One journey entry per screen.

## Don't

- Do not use urgency to push the start.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# StatusChip

The status of a request. 48 statuses with their colour and icon, exactly as Figma (`approved`, مقبول, added 14 November 2026; `confirmed-booking`, حجز مؤكد with `document-validation`, added 17 November 2026).

**Figma source:** 🃏 Cards › Request Card Status (48 variants): Chips XS, 18 high, text 10, icon 12 (9 November 2026).

**24 November 2026 (Figma re-read, 49 variants):** `rejected` is «مرفوض» with `alert-02` (code had «مرفوضة» with `cancel-circle`). Figma added `Status49`, «مرفوضة» with `alert-02`; code accepts `status49` and `rejected-f` until the DL Manager names it.

**7 December 2026 (Figma re-read):** Request Card Status has 49 statuses. Icons corrected to Figma: `past` → `calendar-remove-02`, `refund-failed` → `alert-02`, `rejected` and `rejected2` → `cancel-01`, `issuing-permits` → `hourglass`, `order-received` → `package-delivered` (new icon). `rejected2` («مرفوضة») is the Figma name for what was Status49; `rejected-f` and `status49` still work.

## Props

| Prop | Type | Notes |
|---|---|---|
| `status` | `string` | Kebab case of the Figma name: `confirmed`, `awaiting-payment`, `order-delivered`… Figma spellings (`Awatining Payment`) also work |
| `children` | `string` | Overrides the label |
| `icon` | `boolean` | Hide the icon |
| `iconName` | `string` |  |

## Use

- Success = done, Pending = waiting on someone, Error = failed or cancelled, Default = over.

## Don't

- Do not invent statuses; ask the DL team to add one.

## Known issues

- Chip text is 10px (was 8), still below the 12px minimum (K2).

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# StatusSheet

A bottom sheet that reports an outcome or asks for one decision: an error, a confirmation, a permission, a cancellation. One title, one line or two of description, at most two buttons.

**Figma source:** [‼️ Status Handlers › Bottom Sheet](https://www.figma.com/design/9yOrGPTn04ZTx3uiDZ5d9o?node-id=68392-32059) (Status Default, Brand, Success, Information, Warning, Error, Image) and [General Bottom Sheet](https://www.figma.com/design/9yOrGPTn04ZTx3uiDZ5d9o?node-id=68392-32076) (19 types), both on [`_General_Bottom_Sheet`](https://www.figma.com/design/9yOrGPTn04ZTx3uiDZ5d9o?node-id=68392-32030) (booleans Show Chips, Show Icon, Description, Instruction, T&C Statement, Primary CTA, Ghost CTA, Prev. Step, and the Additional Content slot) over [Bottom Sheet BG](https://www.figma.com/design/9yOrGPTn04ZTx3uiDZ5d9o?node-id=69025-3308). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**17 November 2026: rebuilt to Figma.** The title is `headline-1-regular` (it was Headline 2) and the description `body-2-light` in `text-content`; the buttons are a Primary MD over a Ghost MD, each as wide as its label (code had two full-width LR buttons); Brand is the gold alert palette; the overlay is Overlay/Soft; the grabber sits over the top padding. New: `image`, `chip`, `instruction`, `children` (the slot), `terms`, `previous`, `fate`, `secondaryFate`, `topAction` and `template`, the General Bottom Sheet types with their copy.

## Figma

- The sheet: 8 from the screen edges, radius 42 at the top and 54 at the bottom, `glass-full` and Shadow/SM as drawn. Content: padding 32 18 48, gap 26, centred.
- Icon: a 72 circle (padding 8) in Alerts/Surface/<status> (Brand: Gold) holding a 38 glyph in Alerts/Icons/<status>: `alert-01`, `information-circle` for Information. Image: the artwork, 165 wide, instead.
- Text: title, then the description 12 below; Instruction (Settings Note) `notes-1-regular` after the Settings glyph.
- T&C Statement: `notes-2-regular` «بالمتابعة، فإنك توافق على» and the underlined «الشروط والأحكام», 12 above the buttons.
- Buttons: Primary MD, Ghost MD 4 below. Prev. Step: the previous sheet's title (`headline-2-regular`, `text-note`) on Mist, peeking above.

## Templates (General Bottom Sheet)

`template` fills status, icon, copy and buttons; every other prop overrides it. `subject` fills `{s}` (a name, a service).

| `template` | Figma type | Status · icon | Buttons |
|---|---|---|---|
| `error` | Something Went Wrong | error · alert-circle | Ghost «إغلاق» |
| `download-failed` | Download Incomplete | error · file-not-found | Primary «حاول مرة أخرى», Ghost «إغلاق» |
| `unsaved-changes` | Unsaved Changes | error · alert-01 | Primary «إكمال البيانات وحفظ التعديلات», Ghost + Fate «المتابعة دون حفظ» |
| `delete` | Delete Confirmation | error · alert-01 | Secondary + Fate «تأكيد الحذف», Ghost «إلغاء الأمر» |
| `location` | Location | brand · location-01 | Primary «تفعيل الوصول للموقع», Ghost «ذكّرني لاحقًا» |
| `location-settings` | Location 2nd time | brand · location-01 · Instruction | Primary «انتقل إلى الإعدادات» |
| `calendar` | calendar access | brand · calendar-04 | Primary «أضف الحجز للتقويم» |
| `calendar-settings` | calendar 2nd time | brand · calendar-04 · Instruction | Primary «انتقل إلى الإعدادات» |
| `notifications` | Enable Notification | brand · notification-square | Primary «تفعيل الإشعارات»; put the notification preview in `children` |
| `refund` | Refund | error · alert-01 · T&C | Secondary + Fate «إلغاء الحجز», Ghost «إغلاق»; put the two refund Select Cards in `children` |
| `wallet-refund` | Wallet Refund | error · alert-01 · T&C | Secondary + Fate «إلغاء الحجز», Ghost «إغلاق» |
| `priority` | Priority | brand · information-circle | Ghost «إغلاق» |
| `payment-failed` | Payment Failed | error · cancel-circle-half-dot | Primary «ادفع بطريقة أخرى» |
| `payment-expired` | Payment session expired | error · alert-01 | Primary «حجز جديد» |
| `update` | Force Update | brand · `image` (the app) | the store button in `children`, Ghost «ذكّرني لاحقًا»; `force` hides it |

No internet and Full Screen Error are `EmptyState` (full page) in a screen. Companion MGM and General Template are layouts: compose them in `children` (MemberCard rows, TextField counters).

Where the templates differ from Figma, and why (known issues F76–F78): Fate only where the action removes or cancels (Figma also puts it on retry, pay another way, new booking and the location permission); Location asks with the Brand palette, as Calendar and Notifications do (Figma uses Error); the copy follows the house rules («لم تُحفظ» for «لم يتم حفظها», «وسيُعاد المبلغ» for «وسيتم استرداد المبلغ», «نسك» for «نُسك»).

## Props

| Prop | Type | Notes |
|---|---|---|
| `status` | `'default' \| 'brand' \| 'success' \| 'information' \| 'warning' \| 'error' \| 'image'` | Default `default` |
| `template` | `string` | A General Bottom Sheet type (table above) |
| `subject` | `string` | Fills `{s}` in the template copy |
| `title` | `string` | What happened |
| `body` | `string` | Description: what it means and what to do |
| `iconName` | `string` | The 38 glyph; default `alert-01` (Information `information-circle`, Success `checkmark-circle-02`) |
| `icon` | `boolean` | Show Icon. Default true |
| `image`, `imageAlt`, `imageWidth` | `string`, `string`, `number` | The artwork in place of the icon (Status Image), 165 wide |
| `chip`, `chipIcon` | `string` | Show Chips: a Chip LR above the icon |
| `instruction` | `string` | Settings Note, for example «الإعدادات > التطبيقات > نسك > الموقع > دائمًا» |
| `children` | `node` | Additional Content (the slot) |
| `terms` | `boolean \| { lead, label, href, onClick }` | T&C Statement |
| `primary`, `onPrimary` | `string`, `() => void` | Primary MD |
| `primaryIcon` | `string \| false` | A glyph on the primary's end (Icon=Right) |
| `fate` | `boolean` | Secondary + Fate: only for an action that removes or cancels |
| `secondary`, `onSecondary` | `string`, `() => void` | Ghost MD |
| `secondaryFate` | `boolean` | Ghost + Fate, to discard |
| `previous` | `string` | Prev. Step: the previous sheet's title, peeking above |
| `force` | `boolean` | No dismissing button (a forced update) |
| `topAction`, `arrow`, `arrowLabel`, `onArrow` | see BottomSheet | Bottom Sheet BG › Top Action |

## Use

- Errors open with what happened and guide the next step: «تحقّق من بيانات بطاقتك، أو جرّب طريقة أخرى لإكمال الدفع.»
- Ask for a permission only after showing its value; when it was refused, use the `-settings` template with the path.
- Adverse outcomes are agentless and never use «تم»: «انتهت مهلة الدفع», «أُلغي حجزك».

## Don't

- Do not put a blessing on an error or payment message.
- Do not use Fate (red) for a retry or a permission; it says "this removes something".
- Do not use a sheet for a success that needs no action; use a NoticeBar.

## Accessibility

`role="alertdialog"`, `aria-modal`, named by the title. The icon is decorative. Focus the primary when the sheet opens and return focus to the trigger when it closes.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# StepCard

A journey step card with status, tag and the next action.

**Figma source:** 🪁 Booking Experience › 🏖️ Tickets and Reservation › Step Card (17 statuses: Current, Completed, Disabled, Action, Track, Tag, Requirement, In progress, Exception request, Cancellation, Failure…). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**5 December 2026:** the 🏖️ Travel file is now [🪁 Booking Experience](https://www.figma.com/design/ozi4A2gUbVXbzbUJ3MF4uU/?node-id=70393-17066) (same file, renamed); its parts live on the 🏖️ Tickets and Reservation page. No change to this component.

## Props

| Prop | Type | Notes |
|---|---|---|
| `status` | `'current' \| 'completed' \| 'disabled' \| 'next'` |  |
| `number` | `number` |  |
| `title` | `string` |  |
| `description` | `string` |  |
| `tag` | `string` |  |
| `action` | `string` |  |

## Use

- Only the current step carries an action.

## Don't

- Do not show a disabled step without saying what unlocks it.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# Steps

A horizontal step bar for order and request progress.

**Figma source:** [🔦 Tracker › Steps](https://www.figma.com/design/nj7L8ks27djv1LmxZYFTM8/?node-id=70451-491) on `_Step Master` (State Previous, Current, Next). Status variants: OrderReview, OrderPreparation, OrderShipped, OutForDelivery, Delivered (five steps) and CancellationRequested, CancellationProcessing, RefundInProgress (three steps). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**14 November 2026, night: rebuilt as a replica** after the library publish (default modes). The afternoon version used 20 instead of 18 for the start padding and gaps, 20/30 instead of 18/32 for the label, a flat glow and no gradient on the current line.

## Figma, part by part

- Steps sit in a row with no gap, start-aligned and top-aligned; each step hugs its label.
- **Point row:** 20 high, 18 (`space-nr`) in from the start, then the 20 point, 18, and a 1 px (`border-thin`) line to the end of the step. The final step has no line.
- **Previous:** a 12 `surface-10-ink` dot; the line is `surface-07-slate`.
- **Current:** the stage icon, 20, in `icons-illumination`, over the *Breathing Effect* (a soft `surface-illumination` → `surface-shade-5` glow, 34 × 34, 60%, blurred 10.9). The line runs `surface-07-slate` at the point and fades to clear 76% of the way along. The glow breathes once (4 s, to a small `surface-shade-3` glow and back) and then rests; no motion under reduced motion (DL-17).
- **Next:** a 12 ring, 1 px `surface-05-smoke`; the line is `surface-04-mist` fading the same way; the label at 40%.
- **Label:** 12 under the row; 18 in from the start, 32 at the end, gap 4. Title `notes-1-regular` in `text-heading`; the current step adds its details in `notes-2-light`, `text-note`.

| Figma Status | `current` | Stage icon of the current step |
|---|---|---|
| OrderReview · OrderPreparation · OrderShipped · OutForDelivery · Delivered | 0 · 1 · 2 · 3 · 4 | package-search · package-receive · package-moving · delivery-truck-02 · safe-delivery-01 |
| CancellationRequested · CancellationProcessing · RefundInProgress | 0 · 1 · 2 | package-out-of-stock · delivery-view-01 · money-exchange-01 |

## Props

| Prop | Type | Notes |
|---|---|---|
| `steps` | `(string \| { title, details?, icon?, state? })[]` | `details` shows on the current step; `icon` is its stage icon; `state` ('prev' \| 'current' \| 'next') overrides `current` |
| `current` | `number` | Index of the current step; the ones before it are Previous |
| `ariaLabel` | `string` | Names the list; default "Progress" / «التقدم» |

## Use

- Three to five steps with short labels. Wider than the screen, the bar scrolls sideways.
- The Figma labels are kept verbatim in the preview; their copy review is parked (F20, F30).

## Don't

- Do not use for flows people move through themselves; use a form progress.

## Accessibility

An ordered list with `aria-current="step"`; previous and next steps add «مكتملة» / «قادمة» for screen readers; the point row is hidden from them.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# SupportSheet

The help sheet of a service: quick actions (maps, lost and found, emergency), the service FAQ, Nusuk AI, sponsors, and the SOS view with medical help and emergency numbers. New in code on 24 November 2026.

**Figma source:** [🧭 Navigation › Support Bottom Sheet](https://www.figma.com/design/7qHX6LqdotAU59Jr5UIsfw/?node-id=69401-7457) (Status Default, SOS) on `_Support Bottom Sheet Master`.

## Anatomy

| Part | Spec |
|---|---|
| Sheet | Bottom Sheet BG, padding 8, grabber 36 × 5 Mist |
| Action tiles | three 72-high tiles, radius 22, Ivory; Emergency in Alerts/Surface/Error with `ambulance` in the error colour; 20 icon over Notes 1 |
| FAQ card | white, padding 32 / 18, 18 apart: title (18), Header Tabs LR without track (icons `zap`, `menu-circle`), Collapsed Sections (Ivory, radius 12, 4 apart), Secondary SM «عرض الكل», Nusuk AI prompt, sponsors row «برعاية» |
| SOS | back row (Secondary XS `arrow-left-02`, «العودة»), the help card (gold location rings, 45 avatar, Headline 20, Secondary SM `arrow-right-02`), two number tiles (`cardiogram-02` Red Crescent, `police-badge` police, 1966) and the WhatsApp Option Card (`whatsapp`, `message-edit-02`) |

## Props

| Prop | Type | Notes |
|---|---|---|
| `status` | `'default' \| 'sos'` | |
| `actions` | `{ icon, label, fate?, onClick }[]` | Default maps, lost and found, emergency (`onSos`) |
| `title`, `tabs`, `faqs`, `onAll` | `faqs`: `{ q, a }[]` | FAQ |
| `aiText`, `aiLabel`, `onAi` | | Nusuk AI prompt |
| `sponsors` | `{ src, alt }[]` | Sponsor logos |
| `helpTitle`, `helpAction`, `onHelp`, `numbers`, `whatsapp`, `onBack` | | SOS |
| `allLabel` | `string` | The FAQ's «عرض الكل» button |
| `sponsorLabel` | `string` | The sponsors caption, default «برعاية» |
| `onSos` | `() => void` | The emergency tile in Default (opens SOS) |
| `whatsappTitle` / `whatsappAction` | `string` | SOS: the WhatsApp card's title and action |
| `backLabel` | `string` | SOS: the back button, default «العودة» |
| `ariaLabel` | `string` | Names the sheet |
| `sos` | `boolean` | Older name for `status: 'sos'` |

## Use

- Numbers are tappable (`tel:`); keep them left to right.
- Emergency opens SOS in one tap; never put it behind a menu.

## Don't

- Do not add urgency or alarm styling beyond the Error tile; the SOS view is calm and direct.


---

# Switch

Turns a setting on or off immediately.

**Figma source:** 📻 Switches, Checkbox and Radio › Switch (Status × Size). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**19 November 2026 (the DL Advisor's comments on the design system page):** 8 between the switch and its label at every size. SM 32 × 16, MD 42 × 21, LR 54 × 27, with the knob 16 × 12, 24 × 18 and 32 × 24; on turns the knob toward the trailing side, so in right to left it travels left and starts on the right. The preview is a Status × Size matrix, right to left by default.

**14 November 2026 (read from Figma):** sizes SM / MD / LR = track 32 × 16 / 42 × 21 / 54 × 27 with a knob 16 × 12 / 24 × 18 / 32 × 24 (`control-toggle-*`, `control-toggle-icon-*`; MD was 40 with a 20 knob in code). Off `surface-04-mist`, on `surface-10-ink`, white knob. Disabled: `surface-03-pearl` track with a `surface-04-mist` knob and a `text-note` label (was 38% opacity). Error: the track is solid `alerts-surface-solid-error` and the label `alerts-text-error` (was a red outline). Label 14 / 16 / 18 (`control-text-*`), gap 8 / 12 / 12 (`control-gap-*`).

## Props

| Prop | Type | Notes |
|---|---|---|
| `checked` | `boolean` |  |
| `label` | `text` |  |
| `ariaLabel` | `string` | The name when there is no visible label |
| `status` | `'default' \| 'error' \| 'disabled'` |  |
| `size` | `'sm' \| 'md' \| 'lr'` | Figma Size; `sm` is the default |
| `onChange` | `(checked) => void` |  |

## Use

- Use for settings that apply at once (reminders, notifications).
- The control is 16–27 high and carries tap padding to 48 × 48. Stack them in rows at least 48 high.

## Don't

- Do not use a switch inside a form that needs a submit; use a checkbox.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# TabBar

Everything that sits at the bottom of a phone screen: the home tab bar with Nusuk AI, and the action bars (CTAs, cart, filters, share, habits). All end with the home indicator.

**Figma source:** 🧭 Navigation › Tab Bar (18 variants: Active × RTL), Home Item, Marketplace Cart and `_Shop CTA`, read 8 November 2026.

**6 December 2026 ([🧭 Navigation › Tab Bar](https://www.figma.com/design/7qHX6LqdotAU59Jr5UIsfw/?node-id=68392-25296), 22 Active values):** **Landing Today** now reads اليوم · السفر · المحتوى (`madinah-city`) · السوق · نسك AI (`ai-magic`); the old home set (with the Haramain tab and «الكل») is **Landing Haramin** (was Active19). New booleans: Show Text (the title line: leave `title` out), Primary Action on Action & Input and Loading (`primary={false}`), and a Slot on Action & Input in place of the field (`children`).

**5 December 2026 ([🧭 Navigation › Tab Bar](https://www.figma.com/design/7qHX6LqdotAU59Jr5UIsfw/?node-id=68392-25296), 22 Active values):** new **Book Now** (`book-now`): the title over an Ink capsule (52, padding 4) with «ابتداء من» and the price at the start and a white CTA MD «حجز موعد» with `arrow-left-02` at the end. New **Selection** (`selection`, _BottomTab master Mode=Multiple Actions): a `check-list` glass circle at the start and a glass group of four SM icon buttons at the end (back, back, approve Green, reject Fate solid). Payment's label is «متابعة الدفع». Figma dropped Landing (Landing Today stays); `landing` still renders the home bar.

**19 November 2026 (the DL Advisor's comments on the design system page):** no solid background, only the two-layer progressive blur; the bar's children draw no background of their own (only the container is glass); a white-fill button takes black text and icon; buttons follow the bar's dark mode.

**24 November 2026 (Figma re-read):** Tab Bar now has 20 Active values. New: **Player** (`type="player"`: a glass group of `play` / `pause`, `go-backward-5-sec` and `1x-faster` at the end, two 40 glass circles `arrow-right-02` and `arrow-left-02` at the start; `onPlay`, `onBack`, `onSpeed`, `onNext`, `onPrev`, `playing`), **AI** (`type="ai"`: the Chat UI AI Tab Bar in its Text state, a 56 glass field «اسأل نُسك AI..» with `mic-01` at the end) and **Keyboard** (the iOS system keyboard: nothing is drawn above the home indicator). `Landing Today` renders the home bar. Figma notes: `Active19` is an unnamed copy of Landing Today, and the set has a new `Slot` property with no content yet ([Figma](https://www.figma.com/design/7qHX6LqdotAU59Jr5UIsfw/?node-id=68392-25296)).

**17 November 2026, later — deprecated home bar removed:** the white home tab bar (Home Item row + «نسك AI» pill, 95 high, top radius 18) and `habits` are deprecated in 🧭 Navigation. Tab Bar's home actives (Landing, Travel, Content, Market/Cart +, Inner Pages) are the glass `_BottomTab master`, so `type` `landing`, `journey`/`travel`, `content`, `market` and `inner-pages` now render **BottomNav** (sliding selected glass, Haramain tab). The action bars stay. The card shows only the current Figma actives.

**17 November 2026:** the glass parts (Inner Pages actions, the Nusuk AI circle) use the GlassBG engine; see BottomNav and GlassBG.

**15 November 2026, evening:** Figma Tab Bar has 16 actives: `Inner Pages` is new (see BottomNav `screen="inner-pages"`) and `Habits` is gone; `habits` still renders for one release (DL-25). No variant has a shadow now, so the bar's 0 −6 30 −12 shadow is removed (N7 closed).

**16 November 2026 (🧭 Navigation, published):** [`_BottomTab master` › Actions](https://www.figma.com/design/7qHX6LqdotAU59Jr5UIsfw) gained a Text slot, the terms line and an optional side button beside the primary CTA.

**18 November 2026 (Moha): no solid fill behind the bar.** What scrolls under it is blurred progressively, strongest at the screen's bottom edge and fading to nothing toward the content: two stacked backdrop layers, a 4 px blur masked over most of the band and a 16 px blur on the outer half, reaching 24 past the bar. The bar's own glass is unchanged. Native: a progressive (variable) blur material behind the bar, not a tinted fill.

**7 December 2026 (Figma re-read):** on the full-size bar the glass sits 4 outside the 18 side margin (x 14 to 388 on a 402 screen) and 11 from the top, so five tabs are 81 wide from 18 to 384, as in Figma. Small and inner-page bars are unchanged.

## Props

| Prop | Type | Notes |
|---|---|---|
| `type` | `'landing-today' \| 'landing-haramin' \| 'book-now' \| 'selection' \| 'landing' \| 'travel' \| 'content' \| 'market' \| 'inner-pages' \| 'actions' \| 'action-input' \| 'loading' \| 'filters' \| 'content-share' \| 'floating-cart-empty' \| 'with-price' \| 'cart-with-count' \| 'payment' \| 'floating-profile' \| 'empty'` | Figma Active. The first five render BottomNav (`journey` = `travel`); `habits` is deprecated |
| `items` | `{ icon, label }[]` | Home tabs. Default: اليوم, رحلتي, المحتوى, المتجر with the Nusuk icons |
| `active` | `number` | Current home tab |
| `title` | `string` | Line above the actions, `notes-1-regular` |
| `text` | `string` | `actions`: the Text slot above the buttons (16 Nov 2026), `notes-1-regular`; replaces `title` |
| `terms` | `boolean \| string` | `actions`: terms line. `true` = «بالمتابعة، فإنك توافق على الشروط والأحكام.» with the terms as a link |
| `termsHref` | `string` | Link of the terms |
| `onTerms` | `() => void` | |
| `side` | `string \| {icon, label, onClick}` | `actions`: Secondary LR icon button (74 × 48) beside the primary. Pass `label` |
| `onPrimary` | `() => void` | |
| `onSecondary` | `() => void` | |
| `primary, secondary` | `string \| false` | CTA labels; `primary={false}` hides the CTA on Action & Input and Loading (Figma Primary Action, 6 Dec 2026) |
| `children` | `node` | Action & Input: the Slot, in place of the field (6 Dec 2026) |
| `total, people, more, action` | `…` | Cart and floating bars |
| `price, fromLabel, quantity, progress` | `…` | with Price, Cart and Habits |
| `actions, onList, listLabel` | `{icon,label,tone?,fate?,onClick}[], fn, string` | Selection (5 Dec 2026): the end group and the check-list button |
| `ai` | `boolean` |  |
| `aiLabel` | `string` |  |
| `decreaseLabel` | `string` |  |
| `increaseLabel` | `string` |  |
| `label` | `string` |  |
| `placeholder` | `string` |  |
| `progressLabel` | `string` |  |
| `active2` | `string` | Figma's property name for `type` |
| `actionIcon`, `actionLabel` | `string` | Action Input: the field's action button (default `arrow-left-02`) |
| `standalone` | `boolean` | Market: the floating cart without the bar |
| `onCart`, `cartLabel`, `quantityLabel`, `addLabel` | | Cart and counter types: the handlers and accessible names |
| `playing`, `onPlay`, `onBack`, `onSpeed`, `onPrev`, `onNext` | | Player (24 November 2026): state and handlers |
| `playLabel`, `pauseLabel`, `backLabel`, `speedLabel`, `prevLabel`, `nextLabel` | `string` | Player: names of the controls (Arabic defaults) |
| `onMic`, `micLabel`, `ariaLabel` | | AI (24 November 2026): the composer's microphone and the field's name |

### Parts

| Part | Figma | Notes |
|---|---|---|
| `HomeItem` | Home Item (Current On / Off) | 56×46, icon 24, `notes-2-regular` |
| `HomeIndicator` | Bars/Home Indicator | 134×5 Ink bar |

## Use

- Home tab bar: use BottomNav (glass `_BottomTab master`); the white 95-high bar is deprecated.
- Action bars fade from transparent to white (80%) so content scrolls under them.
- The Nusuk AI shimmer plays once (3 s) when the bar appears. Replay it only for a new reason, such as a new suggestion; never loop it (M8, WCAG 2.2.2).

## Don't

- Do not put more than four tabs next to Nusuk AI.
- Do not use the home tab bar inside a flow; use an action bar.

## Known issues

- `Screen Controller` and `Keyboard` are not rebuilt (invisible hit areas and the iOS keyboard). `empty` gives the bare home indicator.
- Action & Input uses `TextField type="action"`; Figma shows a GPS icon button inside the field.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.

**17 November 2026, 21:15 ([🧭 Navigation › Tab Bar](https://www.figma.com/design/7qHX6LqdotAU59Jr5UIsfw/?node-id=70301-10665)):** Figma renamed Active=Cart to **Cart with Count** and added **Active=Payment**. Both use `_Shop CTA`: Primary LR, the label first, then `total` and the riyal; Cart with Count keeps the counter (now on Glass BG, 18 from the CTA), Payment's CTA fills the row. `type="cart-with-count"` (`cart` still works) and `type="payment"`; pass `total` and `quantity`. A total shows only the real amount, fees included (M4).


---

# TextField

A field with every Nusuk input type: input, text area, search, select, multi select, mobile, password, OTP, action, credit card, avatar, counter and with logo.

**Figma source:** [⌨️ Inputs › Input](https://www.figma.com/design/DATayAnynnSQqdJQLAi7DR/?node-id=68394-7766) (Type 13 × Status Default, Error, Dissabled [sic] × Filled Off, On = 78 variants) on `_Input_Master`, with Hint and Error Messages Content. Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**24 November 2026 (Figma re-read, rebuilt):**

- **The label sits inside the field.** It is Notes 1 (14) in `inputs-text-placeholder` above the value in Body 2 (16). When the field is empty and not focused, the label stands alone, centred (Filled Off). Code had the label above the field; only Text Area keeps it there.
- **Field line** is 1 px Ivory (`surface-02-ivory`), was Pearl.
- **Error** turns the line, label and value to the error colour, with the Error hint 8 below. There is no alert icon inside the field any more.
- **Disabled** uses the `inputs-surface-disabled` fill and line and `inputs-text-disabled` (14 November had kept the default fill).
- **New type `logo`** (Figma "with logo"): a partner mark at the end, SPL by default, 42 × 24.
- **Mobile** is now two parts, 8 apart: the field, and a 106-wide country-code box («+966» and `arrow-down-01`) at the end.
- **Password** has the eye at the end (`view`; `view-off` while the password is shown) and the criteria under the field as Checkbox SM. In Error, the criteria not met turn red under an Error hint.
- **Action** ends in a Secondary SM icon-only button (`arrow-left-02`), padding 10 on that side. This replaces the Ghost XS link and settles F116.
- **Counter** is a capsule with Secondary SM `remove-01` at the start and `add-01` at the end, the value centred, padding 10.
- **Credit Card** is two rows divided by an Ivory line: card number, then expiry | security code.
- **Avatar** puts the 42 picture with its Positive badge at the start.
- **OTP** boxes share the width, 8 apart.
- **Error Messages Content** (27 approved Arabic errors) ships as `NDL.ERROR_MESSAGES`; pass `errorType` (Figma name, e.g. `"Name Min10"`, `"ID Length"` with `errorValue`).

**14 November 2026:** 12 types × Status × Filled; Error adds the 20-high Hint 8 under the field.

## Props

| Prop | Type | Notes |
|---|---|---|
| `type` | `'input' \| 'text-area' \| 'search' \| 'select' \| 'multi-select' \| 'mobile' \| 'password' \| 'otp' \| 'action' \| 'credit-card' \| 'avatar' \| 'counter' \| 'logo' \| 'calendar'` | Figma Type; `'with logo'` also works |
| `label` | `string` | Inside the field (above it for Text Area). It is the field's accessible name |
| `placeholder` | `string` | An example, shown when the field is focused and empty, never the label |
| `value` | `string` | |
| `state` | `'default' \| 'focused' \| 'error' \| 'success' \| 'disabled'` | `status` and Figma's `Dissabled` also work |
| `hint` | `string` | Help or error text under the field |
| `errorType` / `errorValue` | `string` | One of the 27 Error Messages Content types; `errorValue` fills `%s` |
| `maxLength` | `number` | Text Area counter |
| `length` | `number` | OTP digits (default 4) |
| `values / placeholders / fieldLabels` | `string[]` | Multi Select (2) and Credit Card (3) parts |
| `prefix` / `onCode` | `string` / `() => void` | Mobile country code (default +966) |
| `rules` | `(string \| { label, met })[] \| false` | Password criteria (default the three Figma rules) |
| `revealed` | `boolean` | Password starts shown |
| `actionIcon` / `actionLabel` / `onAction` | | Action button; the label is its accessible name |
| `onDecrease` / `onIncrease` | `() => void` | Counter |
| `avatar / initials / avatarState` | `string` | Avatar picture |
| `logo` / `logoLabel` | `string` | Logo type: an image URL instead of SPL, and its name |
| `ariaLabel` | `string` | The name when there is no visible label |
| `status` | `'default' \| 'error' \| 'disabled'` | Figma's property name for `state` |
| `error` | `string` | Error text shown in the Error state (or use `errorType`) |
| `hintType` | `'hint' \| 'info' \| 'warning' \| 'error' \| 'success'` | The Hint under the field |
| `rulesLabel` | `string` | Password: names the criteria list, default «معايير كلمة المرور» |
| `codeLabel` | `string` | Mobile: names the country-code box, default «رمز الدولة» |
| `increaseLabel` / `decreaseLabel` | `string` | Counter: the add and remove buttons («زيادة», «إنقاص») |
| `ltr` | `boolean` | Left-to-right input (Mobile is always LTR) |

## Use

- Label every field. Put the format in the placeholder or hint ("5X XXX XXXX").
- Take error text from Error Messages Content before writing a new one.
- Numbers, phone numbers and OTP are always Western digits 0–9, left to right.

## Don't

- Do not use placeholder text as the label.
- Do not validate on every keystroke; validate on blur or submit.
- Do not shrink the field; 62 is the touch target.
- `type="otp"` draws the boxes only, for mockups; build the real field with the system one-time-code input.

## iOS and Android

- The in-field label is not a floating Material label: no animation, the label is static at the top when filled and centred when empty.
- Mobile: two fields in an HStack / Row, spacing 8, the country picker 106 wide at the trailing side.
- Password criteria: read-only checkmarks bound to the live rule check, not tappable.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# TimeSlot

A selectable time slot cut as a ticket, with markers and an optional crowd chip.

**Figma source:** 🪁 Booking Experience › 📅 Date & Time › Time slot card (Selected Default / Selected / Disabled × Large On / Off) on _Time slot card Master, Time & Slots section. Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**5 December 2026 (from [🪁 Booking Experience › 📅 Date & Time › Time slot card](https://www.figma.com/design/ozi4A2gUbVXbzbUJ3MF4uU/?node-id=72212-11701); 📅 Date & Time is a deprecated backup):** a new **Large** size, 72 high: the 24 icon at the start (`ramadhan-01` in Figma), the text block on the start side — an optional label in Notes 1 Regular over a range «06:00 ص ← 06:00 ص» (times Body 1 Regular, periods Body 2 Light `text-note`, `arrow-left-02` 12 in Icons/Gray) — and at the end the markers in a row with the crowd chip, now **Chips Gold MD** (was Pending). Large Off is the 54 slot as before, its markers on the top end corner at −2 / −3. In Figma's 312 sample the range runs under the chip (known issue); the code lets the slot grow instead.

**18 November 2026 (Golf Carts review, GC-R13):** a disabled slot shows the disabled state only: no «مكتمل» or any other added text.

**17 November 2026, 21:10 (replica of [📅 Date & Time › Time slot card](https://www.figma.com/design/A7Jna80Khqc6WMQicRfLwU/?node-id=2402-18252)):** built from Figma's own parts: 12 bands top and bottom (corner 18 · ticket 17 · the rest) and a 32 middle, 54 high. Corners Radius/MD, clamped to 12 by the band. The notch is a shallow bite (11.3 wide, 4.2 deep) whose tip sits 27 from the **start** edge (right in Arabic), on the side away from the markers; the Pearl line (Longing when selected) follows it. Markers are 20 (were 22), from −3 / −3 at the end corner, the first on top: soon Ivory, instant shade 5 with `icons-illumination`, prayer white; all Longing with white icons when selected. Text: time Body 1 Regular, period Body 2 Light (reads «06:00 ص»). With `iconName` (24, at the start) or `crowd` (Chips Pending MD, at the end) the text fills the middle, as the master draws it. Default white + Pearl; Selected shade 2 + Longing; Disabled Ivory + Pearl, `text-note`.

## Props

| Prop | Type | Notes |
|---|---|---|
| `status` | `'default' \| 'selected' \| 'disabled'` |  |
| `time` | `string` | «06:00 ص»: the period is taken after the space |
| `period` | `string` | ص / م when `time` has none |
| `markers` | `('soon' \| 'instant' \| 'prayer')[]` | Corner markers, each with a spoken label |
| `crowd` | `string` | Crowd chip; `note` is still read as the same chip |
| `crowdState` | `string` | Chip state, default gold (5 Dec 2026; was pending) |
| `large` | `boolean` | Figma's Large: 72 high with the label, range, icon and tags in one row. On by default when `to`, `label`, `iconName` or `crowd` is given |
| `label` | `string` | Large: the line above the range (Notes 1 Regular) |
| `to, toPeriod` | `string` | Large: the end of the range, «06:00 ص» |
| `note` | `string` | Older name for `crowd`; read as the same chip |
| `iconName` | `string` | Large: the master's icon, 24, at the start (Figma uses `ramadhan-01`) |
| `onClick` | `() => void` | Called when the slot is tapped |

## Use

- Put it on any surface: the notches are transparent.
- Crowd chips reflect real availability.

## Don't

- Never invent scarcity that is not true.
- Do not add a second text note next to the crowd chip.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# Toolbar

The top app bar. It is transparent and floats over the screen; controls sit on glass. Every Figma type is available, in the standard and the Light (on media) version.

**Figma source:** 🧭 Navigation › Toolbar (40 variants: Type [16] × Status × Light), read 8 November 2026. Built from `_Icon Block`, `_Search-bar`, `_DatePicker`, `_Profile`, `_Nusuk AI` and `Glass BG` (Foundation).

**6 December 2026 ([🧭 Navigation › _Progress Bar](https://www.figma.com/design/7qHX6LqdotAU59Jr5UIsfw/?node-id=70242-10727) on .Building Blocks):** the progress bar has **6 steps** in 64 (was 3 in 90): each step done adds one half wave (3 Longing, round caps) from the reading start, alternating arch and dip, then 8 after it a straight 3 Pearl track (none on dark). Process uses it as drawn; Connected Shorts draws it at 1.5 (4.5 strokes), so «4 من 8» shows three half waves.

**5 December 2026 ([🧭 Navigation › Toolbar](https://www.figma.com/design/7qHX6LqdotAU59Jr5UIsfw/?node-id=68392-24950), 24 types):** Landings / LoggedIn shows the account status under the greeting, a Default XS chip «حساب غير موثق» (`accountStatus`, `false` hides it). Landings / Search cycles suggestions after «ابحث عن» (Figma's Cycling-Text: «التمور»، «مياه زمزم»، «إحرام»… one at a time, moving up; held still with Reduce Motion; `suggestions`). Modal / Default draws no chip. Connected Shorts still has two forward arrows in Figma (F142).

**24 November 2026 (Figma re-read):** new type **Connected Shorts** (`type="Connected Shorts"`, also `connected-shorts`): the stepper widget at the start, «4 من 8» in Headline 2 over the `_Progress Bar` (`step`, `steps`), and a glass group at the end with `cancel-01` and two `arrow-right-01`, as Figma draws them (`icons`, `labels` to override). Toolbar is now 24 types. Figma note: the two arrows are the same glyph; the DL Manager should say which is previous and which is next ([Figma](https://www.figma.com/design/7qHX6LqdotAU59Jr5UIsfw/?node-id=70356-11383)).

**19–23 November 2026 (the DL Advisor's comments on the design system page):** the 23 types are previewed in three groups, each with Darkmode, right to left by default. The **Header Effect** is coded ([⚡️ Animation › Header Effect](https://www.figma.com/design/LbeMBujAsmfjZ4NCezrY1b/)): two ellipses blurred 102 px, in Illumination and Shade 2, drift behind the bar on a 12 s loop; `effect={false}` turns it off and Reduce Motion holds the first frame (settles F117; the endless loop is an open question against M8, see Known issues). The 62 status-bar area is always kept above the bar (`safeArea`, `.nk-tb-safe`). Profile's row is an Avatar 56 Positive and a Primary SM share button; Companion shows the people and a user-edit avatar, at most 6; the Almatar booking pill is 44 high and its «…» shows only with `onMore`. On the bar only the container is glass: its buttons draw no background of their own, a white-fill button takes black text and icon, and every button follows the bar's dark mode.

**18 November 2026 (Golf Carts review, GC-R8, GC-R10, F119):** content scrolls under the bar behind a progressive blur from the top; the bar is never solid. Every page under a Toolbar carries Figma's Header Effect (402 × 572: a warm glow over a white blurred circle), coded since 19 November (above). The `Timer` type is a white LR chip with a 14 ring before the time, as Figma draws it (F119, fixed 17 Nov). Prototypes draw the iOS status bar above it at 02:22 with the battery percentage (DL-44).

**17 November 2026 — glass as Figma builds it:** every control now draws [Glass BG](https://www.figma.com/design/avzbRTP9CgpbbO8NgU5Ymo?node-id=65346-1296) with the layers its Figma instance keeps. Icon blocks, the logo, Wallet, the date and booking pills are `control` glass: OS shadows and the Glass Effect carrying a white sheen (50% at the bottom → clear), no Default Fill. The search bar and Top Tabs are `field` glass (OS shadows, the radial fill, the Glass Effect). Secondary Pages / Tabs sits on a flat Ivory track (Glass Off, fill only). The old recipe (white 62% → 34%, a white outline, `saturate(1.4)`) is gone. `glass={false}` (or `data-glass="off"` on an ancestor) draws Glass Off for Android. In dark themes the controls take Dark=On. See GlassBG.

**15 November 2026, evening:** 23 types (46 variants). New `Secondary Pages / Full Search`: back, a 254-wide search field and one action in a single row, 84 high with 32 below. `Secondary Pages / Search` is a title row (title and three actions) over a full-width search row, 142 high with 18 below; code used to draw it as the one-row search, so it now renders `inner` + `with-search`. Landings › `LoggedIn` is the Figma spelling now (`Loggedin` still works); the default greeting uses the Arabic comma (مرحبا، أحمد). Figma: unpublished edits in 🧭 Navigation — publish before developers measure.

**14 November 2026:** 22 types. New `Primary Pages / Title` (188): the icon blocks, then the headline `headline-2-regular` (20) alone, bottom padding 18. `Primary Pages / Tabs` is renamed `Primary Pages / URLs` (244; its Secondary SM buttons are 119 wide, was 127). `Landings / Search` is 204 high (was 212; search row 18 under row 1). Both old and new names work in code.

**12 November 2026:** type 21, `booking` (Figma `Almatar`): back, a booking pill (`route: [from, to]`, `meta: string[]`, a more button) and a currency button. Figma names it after a partner; code names the job (DL-31).

**10 November 2026:** 20 types × `darkmode`. Pass the Figma type name (`'Secondary Pages / Default'`); the short names still work. `status`, `market-landing` and `market-category` are deprecated. The full table is in DESIGN.md › M9 › Toolbar.

**17 November 2026:** the Process progress counts steps, as Figma's `_Progress Bar` now does (Step 01, 02, 03 × Darkmode): one 30 × 12 wave block per step done (`.Building Blocks`, 3 px `surface-longing`, round), from the reading start, then 8 apart a straight 3 px track to the end (`surface-03-pearl`; white on `light`). Pass `step` (and `steps`, default 3); `progress` still works and rounds up to a step.

**16 November 2026:** the Process progress follows the new [🧭 Navigation › `_Progress Bar`](https://www.figma.com/design/7qHX6LqdotAU59Jr5UIsfw): 90 × 20, a straight 3 px track (`surface-03-pearl`, white on `light`) and a wavy 3 px active part in `surface-longing` from the reading start (was 70 × 8, 1.6 px, grey wave with a gold gradient). `progress` is 0–1.

**18 November 2026 (Moha): no solid fill behind the bar.** What scrolls under it is blurred progressively, strongest at the screen's top edge and fading to nothing toward the content: two stacked backdrop layers, a 4 px blur masked over most of the band and a 16 px blur on the outer half, reaching 24 past the bar. The bar's own glass is unchanged. Native: a progressive (variable) blur material behind the bar, not a tinted fill.

## Props

| Prop | Type | Notes |
|---|---|---|
| `type` | `'landing' \| 'primary' \| 'inner' \| 'back' \| 'close' \| 'search' \| 'top-tabs' \| 'companion' \| 'nusuk-ai' \| 'process' \| 'profile' \| 'date-picker' \| 'timer' \| 'market-landing' \| 'market-category' \| 'market-product'` | Figma Type. Figma names (`InnerPages`, `Back With Title`, `MarketPlace Landing`…) also work |
| `status` | `'scrolled' \| 'with-search' \| 'with-tabs' \| 'leading-trailing' \| 'logged-in' \| 'no-account' \| 'with-categories'` | Figma Status. Adds the second row (headline, search, tabs, categories) where Figma has one |
| `light` | `boolean` | Figma `Light=On`: dark glass and white content, for photos, video and Ink. `dark` is an alias |
| `title` | `string` | `headline-2-regular`, `Text/Content`, one line with ellipsis |
| `actions` | `string[]` | Icons in the trailing glass group (1–4). Each button is 44×38 with a 24 icon (`Buttons/MD` wide, `Buttons/SM` high) |
| `leadIcon / trailIcon` | `string` | Swap the single glass buttons (back, close, menu…) |
| `backLabel, leadLabel, trailLabel, actionLabels, cartLabel` | `string, string[]` | Names for the icon buttons. Back, close, menu, support and cart are named already (Arabic; English with `lang="en"`); action icons read "إجراء 1", so pass `actionLabels` |
| `tabs, activeTab` | `string[], number` | Glass tabs (`with-tabs`, `top-tabs`) |
| `statusBar` | `boolean` | Draws the 62px iOS status bar, for mockups and decks only |
| `step, steps` | `number` | Process: steps done, of `steps` (default 6 since 6 Dec 2026; was 3) |
| `wallet, avatar, chip, timer, date, progress, people, nusukId, cartCount` | `…` | Content for the type that uses it |
| `accountLabel` | `string` |  |
| `categories` | `string[]` |  |
| `currencyLabel` | `string` |  |
| `dark` | `boolean` |  |
| `darkmode` | `boolean` |  |
| `dot` | `boolean` |  |
| `flush` | `boolean` |  |
| `greeting` | `string` |  |
| `initials` | `string` |  |
| `location` | `string` |  |
| `meta` | `string[]` |  |
| `more` | `string` |  |
| `moreLabel` | `string` |  |
| `notificationsLabel` | `string` |  |
| `onAccount` | `() => void` |  |
| `onMore` | `() => void` |  |
| `placeholder` | `string` |  |
| `route` | `[string, string]` | `booking` (Figma: Almatar): route [from, to], trip facts, the more button and the currency button |
| `shareLabel` | `string` |  |
| `time` | `string` |  |
| `glass` | `boolean` | `false` = Glass BG Glass=Off on every control (Android). Same as `data-glass="off"` on an ancestor (17 November 2026) |
| `safeArea` | `boolean` | The 62 status-bar area is always kept above the bar (19 November 2026); `false` only for an embedded bar |
| `effect` | `boolean` | The Header Effect breathing gradient behind the bar; `false` turns it off |
| `icons`, `labels` | `string[]` | Connected Shorts: the end glass group's icons and names |
| `cartIcon` | `string` | Market types: the cart icon, default `shopping-basket-01` |
| `edit` / `editLabel` | `boolean` / `string` | Companion: `false` hides the user-edit avatar; its name, default «تعديل» |
| `accountStatus` | `string \| false` | Landings / LoggedIn: the chip under the greeting, default «حساب غير موثق» |
| `suggestions` | `string[] \| false` | Landings / Search: the words that cycle after the placeholder |

### Parts you can use on their own

| Part | Figma | Notes |
|---|---|---|
| `IconBlock` | `_Icon Block` | Glass pill, 44 high (`Buttons/MD`), 1–4 icon buttons; `dot`, `badge` |
| `SearchBar` | `_Search-bar` | Glass, 44 high (`Buttons/MD`), 18 icon, `body-2-light` |
| `Glass` | Foundation › Glass BG | `dark` for Dark=On |
| `StatusBar` | `_Status Bar` | Black / White, mockups only |

## Use

- Back on inner pages; Close on tasks that open over the flow (`close`, `date-picker`).
- Use `light` only over media or Ink; the standard bar sits on the screen background.
- Keep the bottom padding Figma gives each type (32 with one row, 18 with two).

## Don't

- Do not add a background colour to the bar; the glass is the surface.
- Do not put more than four icons in a glass group.
- Do not leave an action icon without a name.

## Known issues

- Figma `Light=On` and `Light=Off` of Landings › Loggedin hold different content (avatar and CTA only in Light=On). Code follows Light=Off; pass `avatar` to add the avatar (N2).
- Bottom padding differs between the Light versions of Close With Title, Companion MGM and Nusuk AI (N3). Code uses the Light=Off values.
- The GLASS effect (refraction, light 0.8 at 150°) has no CSS equal. Code uses the same fills plus a 2px backdrop blur and an inner rim.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# UpcomingRequests

The person's next bookings at the top of a landing page.

**Figma source:** 🏠 Landing Experience V2 › CMS (`9qmiMkJqcEMFY8vbxhcP6r`) › Rawdah Landing › Quick Actions. Read 9 November 2026.

## Anatomy

- Section title (tight) with "عرض الكل"; RequestCards 386 wide, gap 8, side padding 8
- Upcoming cards hide the past-status row

## Logic

- Intent: what I already booked comes first.
- Reassurance: date, time and status at a glance (Feedback).
- Data: one CMS section = `{ pattern, title, tag?, actionLabel?, items[] }` (see Page).

## Don't

- Do not restyle the cards inside; configure them.
- Do not nest a pattern inside another pattern.

## Native

iOS: a `Section` in a `ScrollView`/`List` with a horizontal `ScrollView` + `LazyHStack` for rows. Android: a `LazyColumn` item with a `LazyRow` (contentPadding 8 dp, spacedBy 8 dp). Rows snap to items.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# VerticalStepper

A vertical timeline of journey steps: done, current, next.

**Figma source:** [🔦 Tracker › Vertical Stepper Mobile](https://www.figma.com/design/nj7L8ks27djv1LmxZYFTM8/?node-id=70392-810) (State Done, Current, Next × Step Start, Middle, Last) on `_Stepper Step Master Mobile`, `_Stepper Point` and `_Tracker Status`. Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**14 November 2026, night: rebuilt as a replica** after the library publish (values in the default modes; 267 measured checks pass, see the change log). The code of 12 November drew a 24 rail, a breathing current dot, gold chips and a rail on every state; Figma has none of that.

## Figma, part by part

- **Step:** a row, 12 (`space-sm`) between the rail and the card column; the rail sits at the start edge. The card column has 8 (`space-xs`) above and below; Start has none below, Last none above.
- **Rail:** 20 wide (`dimension-nr`), gap 4. Line above the point 18 long, line below to the end of the step, both 1.5 (`border-medium`) in `surface-06-ash`. Start hides the line below; Last hides the line above (kept in the flow) and has 18 more above, so its point sits 40 from the top (22 for Start and Middle).
- **Points:** Done is a 20 circle in `surface-longing` with a white check (8.37 × 6). Next is the 10 `icons-longing` dot of `_Ongoing Master`, centred. Current has **no rail** (Figma hides it), so its card spans the full width (known issue F33).
- **Card:** `surface-01-white`, radius 18, padding 18, gap 18, shadow 0 1 2 at 3% Ink (Figma's `New/XS`, not a Foundation style: F35). Inside, in order: title `body-2-regular` in `text-heading` and time `notes-2-light` (8 apart); description `notes-1-regular` in `text-note` (12 below); status chips (Chips Pending MD, 8 apart); last update `notes-2-light` in `text-note`; an Alert (Figma: type Error, no icon); CTAs: two SM buttons, Primary at the start, each half the width, 8 apart.
- Figma's variants turn on Status, Description and Last Update and turn off Alerts and CTAs; in code each part shows when you pass it.

## Props

| Prop | Type | Notes |
|---|---|---|
| `steps` | `{ state, step?, title, time?, description?, status?, lastUpdate?, alert?, actions? }[]` | `state`: 'done' \| 'current' \| 'next'. `step`: 'start' \| 'middle' \| 'last', the Figma variant; by default the first item is Start, the final item Last, the rest Middle. `status`: chips, Pending by default as in Figma, or `{ label, state }`. `alert`: a DL Alert (`type: 'error', icon: false` in Figma). `actions`: two SM Buttons, primary first |
| `ariaLabel` | `string` | Names the list; default "Progress" / «التقدم» |

## Known issues in Figma (code follows them)

- **F33** Current hides the rail. **F34** Start keeps the line above and hides the one below, Last the reverse, so a list stacked Start → Last has gaps in its rail; stacked with `step` 'last' first and 'start' final it joins. **F35** `New/XS` is not in Foundation. **F36** Last's extra 18 is bound to `Space/MD` of an older Layout collection (Foundation's Space/MD is 20). **F37** Next uses `_Stepper Point` Step=Current, and nothing breathes.

## Use

- Use for journeys with dependencies (visa → flight → permit), one step per service fact.

## Don't

- Do not show more than one current step.
- The time stamp and last update are facts from the service, never estimates.

## Accessibility

An ordered list with `aria-current="step"` on the current step; done and next steps add «مكتملة» / «قادمة» (completed / upcoming) for screen readers. The rail is hidden from them.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.


---

# VisaUserBlock

A traveller tile for visa and booking lists.

**Figma source:** 🪁 Booking Experience › 🏖️ Tickets and Reservation › Visa User Block. Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**5 December 2026:** the 🏖️ Travel file is now [🪁 Booking Experience](https://www.figma.com/design/ozi4A2gUbVXbzbUJ3MF4uU/?node-id=70393-17066) (same file, renamed); its parts live on the 🏖️ Tickets and Reservation page. No change to this component.

**19 November 2026 (the DL Advisor's comments on the design system page):** right to left with Arabic names by default, as Figma draws it.

**18 November 2026 (review comments of 17 Nov: RTL everywhere):** the name starts on the start side (right in Arabic) and wraps to two lines before the ellipsis; the check sits at the top end corner (left in Arabic), mirroring Figma. The default name is Arabic («أحمد محمد علي»).

**17 November 2026:** white, radius 18, padding 18/12, gap 8, Shadow/XS. The Latin name in Notes 1, 93 wide, two lines then …; a 20 gender icon (muslim / hijab) and the flag (20 × 15). Selected adds checkmark-circle-02 (18) top right and a Longing line.

## Props

| Prop | Type | Notes |
|---|---|---|
| `name` | `string` | As on the passport |
| `gender` | `'male' \| 'female'` |  |
| `flag` | `string` | Emoji or image |
| `selected` | `boolean` |  |
| `onClick` | `fn` |  |

## Use

- Show the passport name as written.

## Don't

- Do not translate the name.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.

