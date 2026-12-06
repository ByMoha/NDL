# Prompts · `design-critique`

Ready-to-paste prompts for `design-critique`, one for each job it does. Replace the words in [brackets], attach what the prompt names, and send. Every prompt works in Arabic too. The whole library, for every skill in the plugin, is `PROMPTS.md` at the plugin's root.

## How to get good results

- **Name the skill first** when two could fit: "Using nusuk-dx, …". The DL skill answers to "Using the Nusuk DL, …".
- **Give the source.** A Figma link with its node id beats a screenshot, and a screenshot beats a description. Figma is the source of truth: Claude mirrors it and raises conflicts as questions.
- **New work starts with the intake** (DL-43). Claude asks only what changes the build, and the empty fields of the task's row in the Notion DX Tracker. Answer them, or say "assume, and mark the assumptions".
- **Ask for the evidence.** "Done", "fixed" and "matches Figma" come with a screenshot, a measurement or a file read from the same pass; ask for it when it is missing.
- **Expect Proposed.** Anything the DL does not have comes back labelled Proposed, with the request to the DL Manager drafted.
- **Faith text comes from you.** Claude never sources an ayah or a hadith and never gives a ruling: paste the approved text with its source.
- **Several skills, one prompt.** A job that spans skills can name them all, as the chains at the end of the library do.

## `design-critique` · structured critique

**Use it for:** heuristic, UX-law, pattern, information-architecture and excise reviews. In Nusuk work DESIGN.md M13 sets the protocol: strengths first, S0–S4 and E0–E4, and no named rule means taste.

**Give it:** the screen or flow, its fidelity, and the person's moment (calm, anxious, in a crowd).

**You get:** findings tied to a named principle, sorted by severity and ease, each with its fix.

### A structured critique
> Using design-critique with the Nusuk protocol, critique [screen]: context first, strengths, then each finding with the heuristic or UX law it breaks, severity S0–S4, ease E0–E4 and the fix.

### Count the excise
> Using design-critique, run an excise audit of [flow]: the taps that move the task forward against the taps that don't, and how to remove the difference.

### Information architecture
> Using design-critique, evaluate the information architecture of [menu or service]: labels, grouping, findability, and where people would look first.

### The five Krug checks
> Using design-critique, run the five Krug checks on [screen]: scanning, satisficing, self-evident, navigation and goodwill.
