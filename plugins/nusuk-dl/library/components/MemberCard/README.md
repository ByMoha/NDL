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
