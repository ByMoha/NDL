# Prompts · `humanizer`

Ready-to-paste prompts for `humanizer`, one for each job it does. Replace the words in [brackets], attach what the prompt names, and send. Every prompt works in Arabic too. The whole library, for every skill in the plugin, is `PROMPTS.md` at the plugin's root.

## How to get good results

- **Name the skill first** when two could fit: "Using nusuk-dx, …". The DL skill answers to "Using the Nusuk DL, …".
- **Give the source.** A Figma link with its node id beats a screenshot, and a screenshot beats a description. Figma is the source of truth: Claude mirrors it and raises conflicts as questions.
- **New work starts with the intake** (DL-43). Claude asks only what changes the build, and the empty fields of the task's row in the Notion DX Tracker. Answer them, or say "assume, and mark the assumptions".
- **Ask for the evidence.** "Done", "fixed" and "matches Figma" come with a screenshot, a measurement or a file read from the same pass; ask for it when it is missing.
- **Expect Proposed.** Anything the DL does not have comes back labelled Proposed, with the request to the DL Manager drafted.
- **Faith text comes from you.** Claude never sources an ayah or a hadith and never gives a ruling: paste the approved text with its source.
- **Several skills, one prompt.** A job that spans skills can name them all, as the chains at the end of the library do.

## `humanizer` · writing that reads as a person's

**Use it for:** finding and removing the signs of AI writing in English and Spanish prose, in the author's own voice. Never for Quran, hadith or approved faith text; Arabic follows the Nusuk writing guide.

**Give it:** the text, and a sample of your own writing if you have one.

**You get:** the rewrite, or the list of patterns it found, by tier.

### Rewrite a draft
> Using humanizer, rewrite this so it doesn't read as AI-written, in my voice: [text].

### Find the patterns only
> Using humanizer, detect only: list the AI-writing patterns in this draft by tier, without rewriting it: [text].

### Compare with my voice
> Run humanizer --diff on this draft against my writing sample. How close is it, and where does it drift? Sample: [sample]. Draft: [draft].

### One section only
> Run humanizer on the [section] section of this document only, and leave the rest as it is: [document].
