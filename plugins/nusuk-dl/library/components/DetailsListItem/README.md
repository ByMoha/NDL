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
