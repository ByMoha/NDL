# Prompts · `nusuk-ux`

Ready-to-paste prompts for `nusuk-ux`, one for each job it does. Replace the words in [brackets], attach what the prompt names, and send. Every prompt works in Arabic too. The whole library, for every skill in the plugin, is `PROMPTS.md` at the plugin's root.

## How to get good results

- **Name the skill first** when two could fit: "Using nusuk-dx, …". The DL skill answers to "Using the Nusuk DL, …".
- **Give the source.** A Figma link with its node id beats a screenshot, and a screenshot beats a description. Figma is the source of truth: Claude mirrors it and raises conflicts as questions.
- **New work starts with the intake** (DL-43). Claude asks only what changes the build, and the empty fields of the task's row in the Notion DX Tracker. Answer them, or say "assume, and mark the assumptions".
- **Ask for the evidence.** "Done", "fixed" and "matches Figma" come with a screenshot, a measurement or a file read from the same pass; ask for it when it is missing.
- **Expect Proposed.** Anything the DL does not have comes back labelled Proposed, with the request to the DL Manager drafted.
- **Faith text comes from you.** Claude never sources an ayah or a hadith and never gives a ruling: paste the approved text with its source.
- **Several skills, one prompt.** A job that spans skills can name them all, as the chains at the end of the library do.

## `nusuk-ux` · interface copy

**Use it for:** Arabic and English interface copy in Nusuk's editorial conventions: buttons, forms, messages, notifications and short in-app descriptions, in booking flows and worship screens. Not articles or long guides.

**Give it:** the flow, the component, the state and the language, and the facts the copy must carry.

**You get:** the recommended copy first, Arabic and English aligned on action, cause, timing and consequence, and what it flagged rather than guessed.

### Copy for a screen
> Using nusuk-ux, write the Arabic and English copy for the [screen] in [flow]: title, body, buttons and the [state] message. Arabic first; both must agree on action, cause, timing and consequence.

### One message for each way a booking ends
> Using nusuk-ux, write the messages for each way a [service] booking can end: cancelled by the person, cancelled for maintenance, missed, and an incomplete visit. Each gets its own title, body and action.

### Review strings
> Using nusuk-ux, review these strings: [paste]. Keep the original, put your recommended version first, and explain only the changes that matter.

### Translate and keep the keys
> Using nusuk-ux, translate these [Arabic or English] strings into [English or Arabic]: [paste or attach]. Keep IDs, order and placeholders, and list stale or doubtful source strings separately.

### A notification that stands alone
> Using nusuk-ux, write the push notification for [event] in Arabic and English. It must make sense without opening the app.

### A short service description
> Using nusuk-ux, write the in-app description of [service] in two sentences, Arabic and English, from these benefits only: [list].

## Chains that use it

### Copy from first draft to string table
> Write the copy for [flow] with nusuk-ux, check it with nusuk-voice-rules, and give me the string table: key, Arabic, English, notes.

### A mechanic, judged and then written
> Using nusuk-dx, decide whether [mechanic] may ship in [feature]; if it may, write its strings with nusuk-ux and check them with nusuk-voice-rules.
