# Prompts · `learn-taste`

Ready-to-paste prompts for `learn-taste`, one for each job it does. Replace the words in [brackets], attach what the prompt names, and send. Every prompt works in Arabic too. The whole library, for every skill in the plugin, is `PROMPTS.md` at the plugin's root.

## How to get good results

- **Name the skill first** when two could fit: "Using nusuk-dx, …". The DL skill answers to "Using the Nusuk DL, …".
- **Give the source.** A Figma link with its node id beats a screenshot, and a screenshot beats a description. Figma is the source of truth: Claude mirrors it and raises conflicts as questions.
- **New work starts with the intake** (DL-43). Claude asks only what changes the build, and the empty fields of the task's row in the Notion DX Tracker. Answer them, or say "assume, and mark the assumptions".
- **Ask for the evidence.** "Done", "fixed" and "matches Figma" come with a screenshot, a measurement or a file read from the same pass; ask for it when it is missing.
- **Expect Proposed.** Anything the DL does not have comes back labelled Proposed, with the request to the DL Manager drafted.
- **Faith text comes from you.** Claude never sources an ayah or a hadith and never gives a ruling: paste the approved text with its source.
- **Several skills, one prompt.** A job that spans skills can name them all, as the chains at the end of the library do.

## `learn-taste` · corrections into rules

**Use it for:** turning the DL Advisor's corrections in a session into rules, each with its reason. Only his own corrections count (his account); approved rules go to the design system page's UNRELEASED.md › Learnings, and the next release folds them in.

**Give it:** the session, or how many recent chats to read.

**You get:** a report of proposed rules, questions and conflicts; nothing is written until you approve it.

### This session
> /learn-taste: turn the corrections in this session into rules with their why, and stop at the report.

### Recent chats
> /learn-taste [3]: also read my last [3] chats that used the Nusuk plugin.

### Write the approved ones
> Write rules [1 and 3] from the last learn-taste report to the design system page's UNRELEASED.md › Learnings.

### Tidy DESIGN.md
> /learn-taste prune: read DESIGN.md and propose merges for duplicate rules, fixes for contradictions and stricter wording for vague ones.
