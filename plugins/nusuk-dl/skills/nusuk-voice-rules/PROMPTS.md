# Prompts · `nusuk-voice-rules`

Ready-to-paste prompts for `nusuk-voice-rules`, one for each job it does. Replace the words in [brackets], attach what the prompt names, and send. Every prompt works in Arabic too. The whole library, for every skill in the plugin, is `PROMPTS.md` at the plugin's root.

## How to get good results

- **Name the skill first** when two could fit: "Using nusuk-dx, …". The DL skill answers to "Using the Nusuk DL, …".
- **Give the source.** A Figma link with its node id beats a screenshot, and a screenshot beats a description. Figma is the source of truth: Claude mirrors it and raises conflicts as questions.
- **New work starts with the intake** (DL-43). Claude asks only what changes the build, and the empty fields of the task's row in the Notion DX Tracker. Answer them, or say "assume, and mark the assumptions".
- **Ask for the evidence.** "Done", "fixed" and "matches Figma" come with a screenshot, a measurement or a file read from the same pass; ask for it when it is missing.
- **Expect Proposed.** Anything the DL does not have comes back labelled Proposed, with the request to the DL Manager drafted.
- **Faith text comes from you.** Claude never sources an ayah or a hadith and never gives a ruling: paste the approved text with its source.
- **Several skills, one prompt.** A job that spans skills can name them all, as the chains at the end of the library do.

## `nusuk-voice-rules` · house rules for microcopy

**Use it for:** checking and fixing Arabic and English strings against Nusuk's house rules: who speaks in an adverse message, no manufactured urgency, dignity for people, gender-safe placeholders, the six Arabic plural forms and the recurring grammar checks. Use it with nusuk-ux.

**Give it:** the strings, with their placeholders as they are stored.

**You get:** each problem with the rule it breaks, and the corrected string beside it.

### Check strings against the house rules
> Using nusuk-voice-rules, check these strings: [paste]. Flag who speaks (we only for caring acts, adverse outcomes without an agent and never with تم), urgency, dignity, placeholders and grammar, with the corrected string beside each.

### The six Arabic plural forms
> Using nusuk-voice-rules, write all six Arabic plural forms (zero, one, two, few, many, other) of "[count] [noun]" in this sentence: [sentence]. Use positional tokens if the sentence has two values.

### Placeholders that carry a name
> Using nusuk-voice-rules, rewrite these strings so no verb agrees with a %s name: [paste].

### Is this urgency real?
> Using nusuk-voice-rules, is the urgency in this message real or manufactured: [text]? If it is manufactured, rewrite it as a plain fact.

### Messages about a person
> Using nusuk-voice-rules, write the lost-and-found messages for a person who was found, not an object, with the reunion wording, in Arabic and English.

### Check Nusuk Companion lines
> Using nusuk-voice-rules, check these Nusuk Companion lines against the house rules and their hat: [lines]. Flag any second message, narrated hand-off, self-introduction, urgency that isn't real, and praise or a tally on worship.

## Chains that use it

### Copy from first draft to string table
> Write the copy for [flow] with nusuk-ux, check it with nusuk-voice-rules, and give me the string table: key, Arabic, English, notes.

### A mechanic, judged and then written
> Using nusuk-dx, decide whether [mechanic] may ship in [feature]; if it may, write its strings with nusuk-ux and check them with nusuk-voice-rules.

### A Nusuk Companion moment, end to end
> Using the Nusuk DL, place the Nusuk Companion moment for [moment] in [service]; write its line with nusuk-content-writer and check it with nusuk-voice-rules; animate its three beats with nusuk-motion; then hand it off with nusuk-feature-handoff.
