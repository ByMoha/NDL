# StepCard

A journey step card with status, tag and the next action.

**Figma source:** 🪁 Booking Experience › 🏖️ Tickets and Reservation › Step Card (17 statuses: Current, Completed, Disabled, Action, Track, Tag, Requirement, In progress, Exception request, Cancellation, Failure…). Insert the component from the library in Figma; this card mirrors it for concepts, decks and code.

**5 December 2026:** the 🏖️ Travel file is now [🪁 Booking Experience](https://www.figma.com/design/ozi4A2gUbVXbzbUJ3MF4uU/?node-id=70393-17066) (same file, renamed); its parts live on the 🏖️ Tickets and Reservation page. No change to this component.

## Props

| Prop | Type | Notes |
|---|---|---|
| `status` | `'current' \| 'completed' \| 'disabled' \| 'next'` |  |
| `number` | `number` |  |
| `title` | `string` |  |
| `description` | `string` |  |
| `tag` | `string` |  |
| `action` | `string` |  |

## Use

- Only the current step carries an action.

## Don't

- Do not show a disabled step without saying what unlocks it.

## You provide

The content (labels, values, images from Visual Assets) and the container. Colour, type, radius and spacing come from the tokens and are not props.
