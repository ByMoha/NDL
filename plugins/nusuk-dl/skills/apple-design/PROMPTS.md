# Prompts · `apple-design`

Ready-to-paste prompts for `apple-design`, one for each job it does. Replace the words in [brackets], attach what the prompt names, and send. Every prompt works in Arabic too. The whole library, for every skill in the plugin, is `PROMPTS.md` at the plugin's root.

## How to get good results

- **Name the skill first** when two could fit: "Using nusuk-dx, …". The DL skill answers to "Using the Nusuk DL, …".
- **Give the source.** A Figma link with its node id beats a screenshot, and a screenshot beats a description. Figma is the source of truth: Claude mirrors it and raises conflicts as questions.
- **New work starts with the intake** (DL-43). Claude asks only what changes the build, and the empty fields of the task's row in the Notion DX Tracker. Answer them, or say "assume, and mark the assumptions".
- **Ask for the evidence.** "Done", "fixed" and "matches Figma" come with a screenshot, a measurement or a file read from the same pass; ask for it when it is missing.
- **Expect Proposed.** Anything the DL does not have comes back labelled Proposed, with the request to the DL Manager drafted.
- **Faith text comes from you.** Claude never sources an ayah or a hadith and never gives a ruling: paste the approved text with its source.
- **Several skills, one prompt.** A job that spans skills can name them all, as the chains at the end of the library do.

## `apple-design` · Apple-style motion and materials

**Use it for:** making a prototype's motion and materials feel like iOS: response, direct manipulation, interruptibility, springs, momentum, rubber-banding and translucency. DESIGN.md M13's values win (30% and 10%, 35%, 500 ms, cubic-bezier(.32,.72,0,1)).

**Give it:** the prototype or the interaction.

**You get:** the changes, each with the principle behind it, inside the DL's values.

### Make a sheet or a push feel like iOS
> Using apple-design, make the [sheet or push transition] in this prototype feel like iOS: [file]. Interruptible, the finger's velocity handed on at release, rubber-banding at the edges; keep DESIGN.md's values (500 ms, cubic-bezier(.32,.72,0,1)).

### Review materials and depth
> Using apple-design, review the materials and depth in [prototype]: which layers should be translucent and which solid, and why, within the DL's Glass BG.

## Chains that use it

### A prototype that feels native
> Build [flow] with the Nusuk DL; then make it feel installed with mobile-native, apple-design and gestures, and review its motion with review-animations.
