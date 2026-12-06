# Prompts · `nusuk-content-writer`

Ready-to-paste prompts for `nusuk-content-writer`, one for each job it does. Replace the words in [brackets], attach what the prompt names, and send. Every prompt works in Arabic too. The whole library, for every skill in the plugin, is `PROMPTS.md` at the plugin's root.

## How to get good results

- **Name the skill first** when two could fit: "Using nusuk-dx, …". The DL skill answers to "Using the Nusuk DL, …".
- **Give the source.** A Figma link with its node id beats a screenshot, and a screenshot beats a description. Figma is the source of truth: Claude mirrors it and raises conflicts as questions.
- **New work starts with the intake** (DL-43). Claude asks only what changes the build, and the empty fields of the task's row in the Notion DX Tracker. Answer them, or say "assume, and mark the assumptions".
- **Ask for the evidence.** "Done", "fixed" and "matches Figma" come with a screenshot, a measurement or a file read from the same pass; ask for it when it is missing.
- **Expect Proposed.** Anything the DL does not have comes back labelled Proposed, with the request to the DL Manager drafted.
- **Faith text comes from you.** Claude never sources an ayah or a hadith and never gives a ruling: paste the approved text with its source.
- **Several skills, one prompt.** A job that spans skills can name them all, as the chains at the end of the library do.

## `nusuk-content-writer` · Nusuk content

**Use it for:** any content written in Nusuk's name, from the official writing guide: notifications, social posts, app store replies, campaigns, error messages and faith content. It works in Arabic first.

**Give it:** the content type, the language, and one line on the moment or the goal. It asks for anything missing in one go.

**You get:** the text in the guide's format, with notes and alternatives where they matter.

### A social post
> Using nusuk-content-writer, write an [Instagram or X] post in Arabic about [topic], for [audience or moment].

### Reply to an app store review
> Using nusuk-content-writer, reply to this app store review in [Arabic, English or both]: [review]. Courteous, and no promise the service can't keep.

### A campaign message set
> Using nusuk-content-writer, write the message set for [campaign]: headline, body and call to action, in Arabic and English, with no manufactured urgency.

### Faith content around an approved text
> Using nusuk-content-writer, write a short piece for [occasion] around this approved text: [ayah or hadith with its source]. Add no other scripture and no ruling.

### A notification set for a service
> Using nusuk-content-writer, write the Arabic notification set for [service]: the reminder, the update and the completion message.

### The Nusuk Companion's line
> Using nusuk-content-writer, write the Nusuk Companion's nudge for [moment] in Arabic and English under the [logistical or transactional] hat: what, when and one action, in one line, with no sale and no urgency. If the moment is spiritual or a rejection, say why it gets no Companion line.

### Bring a text back to the guide
> Using nusuk-content-writer, rewrite this text so it follows the Nusuk writing guide, and say what you changed: [text].

## Chains that use it

### A Nusuk Companion moment, end to end
> Using the Nusuk DL, place the Nusuk Companion moment for [moment] in [service]; write its line with nusuk-content-writer and check it with nusuk-voice-rules; animate its three beats with nusuk-motion; then hand it off with nusuk-feature-handoff.
