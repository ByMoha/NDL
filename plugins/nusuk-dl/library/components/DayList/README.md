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
