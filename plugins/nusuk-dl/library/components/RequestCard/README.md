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
