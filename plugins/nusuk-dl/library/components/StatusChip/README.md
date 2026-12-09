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
