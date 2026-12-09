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
