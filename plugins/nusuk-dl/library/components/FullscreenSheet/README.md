# FullscreenSheet

A sheet that takes the whole screen: a toolbar to close or go back, the content, and the action bar.

**Figma source:** ⬆️ Modals & Sheets › Fullscreen Sheet With (X) and Fullscreen Sheet With (<). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**5 December 2026 (new, from [⬆️ Modals & Sheets](https://www.figma.com/design/amc1XbBjs5YtztnLxoKvh6/?node-id=68640-6552)):** 402 × 874 on Surface/Screen BK. With (X): Toolbar Modal / Default (the title at the start, `cancel-01` at the end). With (<): Toolbar Secondary Pages / No Actions (back, then the title). The content slot, then Tab Bar › Actions (title, Primary LR, Ghost) at the bottom.

## Props

| Prop | Type | Notes |
|---|---|---|
| `close` | `'x' \| 'back'` | Default `x` |
| `title` | `string` | Toolbar title |
| `children` | `node` | The content |
| `barTitle, primary, secondary` | `string` | Tab Bar › Actions |
| `actions` | `boolean` | `false` hides the action bar |
| `barProps` | `TabBarProps` | Anything else for the bar |
| `statusBar` | `boolean` | Draws the status bar (default true) |
| `className` | `string` | Added to the sheet's class list |
| `type` | `'x' \| 'back'` | Older name for `close` |

## Use

- For a task that needs the full screen: a long form, a list to choose from, terms to read.

## Don't

- Do not stack a fullscreen sheet on another; close one first.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.
