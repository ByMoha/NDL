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
