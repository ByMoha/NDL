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
