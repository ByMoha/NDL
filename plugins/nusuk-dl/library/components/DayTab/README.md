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
