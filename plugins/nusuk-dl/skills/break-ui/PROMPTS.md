# Prompts · `break-ui`

Ready-to-paste prompts for `break-ui`, one for each job it does. Replace the words in [brackets], attach what the prompt names, and send. Every prompt works in Arabic too. The whole library, for every skill in the plugin, is `PROMPTS.md` at the plugin's root.

## How to get good results

- **Name the skill first** when two could fit: "Using nusuk-dx, …". The DL skill answers to "Using the Nusuk DL, …".
- **Give the source.** A Figma link with its node id beats a screenshot, and a screenshot beats a description. Figma is the source of truth: Claude mirrors it and raises conflicts as questions.
- **New work starts with the intake** (DL-43). Claude asks only what changes the build, and the empty fields of the task's row in the Notion DX Tracker. Answer them, or say "assume, and mark the assumptions".
- **Ask for the evidence.** "Done", "fixed" and "matches Figma" come with a screenshot, a measurement or a file read from the same pass; ask for it when it is missing.
- **Expect Proposed.** Anything the DL does not have comes back labelled Proposed, with the request to the DL Manager drafted.
- **Faith text comes from you.** Claude never sources an ayah or a hadith and never gives a ruling: paste the approved text with its source.
- **Several skills, one prompt.** A job that spans skills can name them all, as the chains at the end of the library do.

## `break-ui` · worst-case data

**Use it for:** breaking a component or screen with worst-case data behind a Demo data / Worst case toggle, with Nusuk's cases: four-part Arabic names, Hijri dates, riyal amounts, long permit names and every status.

**Give it:** the component or the screen.

**You get:** what broke with the fix for each, the decisions that are yours, and what held up.

### Break it
> Using break-ui, break [component or screen] with Nusuk's worst cases: four-part Arabic names, Hijri dates, riyal amounts, long permit names and every status. Put them behind a Demo data / Worst case toggle and report what broke.

### Break it and fix it
> Using break-ui, break [component] and fix everything that is not a decision for me.

### Only the worst-case data
> Using break-ui, data only: give me the worst-case fixture and the toggle for [component], without the report.

### Apply chosen fixes
> From the last break-ui report, fix [1 and 3] and check every state again.

## Chains that use it

### A full review of one screen
> Review [screen] with the Nusuk DL, then run accessibility-audit and break-ui on it. One report, each finding labelled with the skill that found it, sorted by severity.
