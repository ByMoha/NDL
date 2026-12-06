# Prompts · `ux-writing`

Ready-to-paste prompts for `ux-writing`, one for each job it does. Replace the words in [brackets], attach what the prompt names, and send. Every prompt works in Arabic too. The whole library, for every skill in the plugin, is `PROMPTS.md` at the plugin's root.

## How to get good results

- **Name the skill first** when two could fit: "Using nusuk-dx, …". The DL skill answers to "Using the Nusuk DL, …".
- **Give the source.** A Figma link with its node id beats a screenshot, and a screenshot beats a description. Figma is the source of truth: Claude mirrors it and raises conflicts as questions.
- **New work starts with the intake** (DL-43). Claude asks only what changes the build, and the empty fields of the task's row in the Notion DX Tracker. Answer them, or say "assume, and mark the assumptions".
- **Ask for the evidence.** "Done", "fixed" and "matches Figma" come with a screenshot, a measurement or a file read from the same pass; ask for it when it is missing.
- **Expect Proposed.** Anything the DL does not have comes back labelled Proposed, with the request to the DL Manager drafted.
- **Faith text comes from you.** Claude never sources an ayah or a hadith and never gives a ruling: paste the approved text with its source.
- **Several skills, one prompt.** A job that spans skills can name them all, as the chains at the end of the library do.

## `ux-writing` · microcopy method

**Use it for:** the general method for interface copy: the four standards (purposeful, concise, conversational, clear), patterns for buttons, errors, empty and success states, and the benchmarks. Nusuk wording itself comes from nusuk-ux, nusuk-voice-rules and M6.

**Give it:** the strings, or the states to write.

**You get:** copy edited against the standards and benchmarks, with the Nusuk wording rules on top.

### Edit against the four standards
> Using ux-writing, edit these strings to be purposeful, concise, conversational and clear, then apply the Nusuk wording rules from nusuk-ux: [paste].

### Every state of a screen
> Using ux-writing, draft the empty, loading, error and success states for [screen], then check them with nusuk-voice-rules.

### Consistency across a flow
> Using ux-writing, audit the microcopy of [flow] for consistency: the same action named the same way everywhere, buttons that name the outcome, and errors that say how to recover.

### Benchmarks
> Using ux-writing, check these strings against the benchmarks for [component]: sentence length, reading level and character limits.
