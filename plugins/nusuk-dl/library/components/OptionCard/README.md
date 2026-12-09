# OptionCard

A choice or setting in a list: with an action, a counter, an icon on top, or a requirement.

**Figma source:** 🃏 Cards › Option Cards (13 types) on `_Master Card` (Mode Default / Transparent / Gray).

**5 December 2026 ([🃏 Cards › Option Cards](https://www.figma.com/design/mg7egvNbr2ciMP04Ig2XDl/?node-id=68435-974), 14 types):** new type **Select**: a 16 ring (Checkbox Icon Master, Longing 1.5; filled Illumination with a tick when chosen) at the start, the description in Body 2 with two MD chips without a background under it (Default with `student-card` for an ID, Success with `arrow-left-02` for a link), and at the end two XS icon buttons: approve (`tick-02`, Green, solid) and reject (`cancel-01`, Fate). Product's sample now shows a photo; the code was already an Avatar.

**18 November 2026 (Golf Carts review, F115, GC-R15):** rows are 18 all round: 60 high on one line, 66 with a small action, 78 with title and description. An empty `title` or `description` renders nothing, and the card spans its container (no 359 cap). Option Cards are list rows, not content cards: STD-07's 26/18 does not apply.

**17 November 2026, revised cards:** the preview now follows the Figma order and names. Figma's names are accepted as `type`: `default` (title + description, no icon, no action), `with-icon` (lead icon, no action), `simple-list`, `with-action` (no icon), `icon-with-action`, `2-actions`, `2-actions-on`, `counter`, `lr-icon-with-action`, `lr-icon`, `top-icon` / `icon-top`, `requirement-item`, `product`. 2 Actions, 2 Actions On and Counter no longer draw a lead icon (Figma has none; pass `iconName` to add one). The LR flag tile is Ivory, as in Figma (was Shade 5).

**15 November 2026, evening:** 13 types. New: `simple-list`, `lr-icon` (the flag tile without an action — **use `lr-icon-with-action` for the one with the button**) and `2-actions-on` (the card slides to reveal a Secondary action (star) and a Fate action (delete-03), each the full card height; `open` on `2-actions` does the same). `_Master Card` is published with modes Default (white, radius 18, shadow), Transparent (Ivory line) and Gray (Ivory fill, radius 14).

**10 November 2026:** new type `product` (picture, name, quantity).

**7 December 2026 (Figma re-read):** `top-icon` is 88 high: padding 12 / 18 and gap 20 between the icon and the text (was 92, padding 18, gap 12). Every other type re-measured and unchanged (78, Counter 80, Select 112, Requirement Item and Product 66).

## Props

| Prop | Type | Notes |
|---|---|---|
| `type` | `'select' \| 'default' \| 'with-icon' \| 'simple-list' \| 'with-action' \| 'icon-with-action' \| '2-actions' \| '2-actions-on' \| 'counter' \| 'lr-icon-with-action' \| 'lr-icon' \| 'icon-top' \| 'requirement-item' \| 'product'` | Figma Type; older names (`action-only`, `without-action`, `text-only`) still work |
| `selected, onSelect, selectLabel` | `boolean, fn, string` | Select: the ring |
| `idValue, idIcon, link` | `string \| false` | Select: the ID chip (default `student-card`) and the link chip (default the title) |
| `onApprove, onReject, approveLabel, rejectLabel` | `fn, string` | Select: the two buttons (Arabic names by default) |
| `open, actions, onMore` | `boolean, {icon,label,fate,onClick}[], fn` | `2-actions`: reveal the swipe actions |
| `title, description` | `string` | `notes-1-light` over `body-2-regular` (Counter swaps them) |
| `status` | `string` | Error chip under the text |
| `iconName` | `string` | Lead icon (24) or tile icon |
| `flag` | `node` | Tile content for LR Icon (flag) |
| `count` | `number` | Counter start value; minus is 40% at 0 |
| `action, actionIcon` | `string` | Secondary XS icon-only button |
| `decreaseLabel` | `string` |  |
| `image` | `string` |  |
| `increaseLabel` | `string` |  |
| `moreLabel` | `string` |  |
| `quantity` | `string` |  |

## Use

- Card: radius 18, padding 18, gap 12 (Requirement: 12 / 18).

## Don't

- Do not use for navigation lists; use DropdownItem.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.
