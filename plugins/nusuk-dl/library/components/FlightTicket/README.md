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
