# Prompts · `nusuk-motion`

Ready-to-paste prompts for `nusuk-motion`, one for each job it does. Replace the words in [brackets], attach what the prompt names, and send. Every prompt works in Arabic too. The whole library, for every skill in the plugin, is `PROMPTS.md` at the plugin's root.

## How to get good results

- **Name the skill first** when two could fit: "Using nusuk-dx, …". The DL skill answers to "Using the Nusuk DL, …".
- **Give the source.** A Figma link with its node id beats a screenshot, and a screenshot beats a description. Figma is the source of truth: Claude mirrors it and raises conflicts as questions.
- **New work starts with the intake** (DL-43). Claude asks only what changes the build, and the empty fields of the task's row in the Notion DX Tracker. Answer them, or say "assume, and mark the assumptions".
- **Ask for the evidence.** "Done", "fixed" and "matches Figma" come with a screenshot, a measurement or a file read from the same pass; ask for it when it is missing.
- **Expect Proposed.** Anything the DL does not have comes back labelled Proposed, with the request to the DL Manager drafted.
- **Faith text comes from you.** Claude never sources an ayah or a hadith and never gives a ruling: paste the approved text with its source.
- **Several skills, one prompt.** A job that spans skills can name them all, as the chains at the end of the library do.

## `nusuk-motion` · films and motion (Proposed)

**Use it for:** feature intro films, 2×2, 2×3 and 3×3 grid reels, the app overview film's brief and storyboard, motion studies, and which motion may ship in the app.

**Give it:** the feature, who it is for and the one moment that proves it, the format, and the DL screens or the Figma link.

**You get:** a brief, a storyboard with the catalogue ID of every motion, and the MP4 with its poster and contact sheet, saying which data and copy are illustrative. Rendering needs a shell with Node 18, Playwright and ffmpeg: Claude Code, or a session that runs code.

### A feature intro film
> Using nusuk-motion, make a 9:16 feature intro film for [feature] from its DL screens. Start with the brief (who it is for, what they worry about, the one moment that proves it), then the storyboard with catalogue IDs, and send the MP4 with its poster and contact sheet.

### A grid reel
> Using nusuk-motion, make a 16:9 2×2 reel of [four services or features], one idea per cell, with an end card, and send the MP4 with its contact sheet.

### The app overview film
> Using nusuk-motion, prepare the app overview film: the brief, the storyboard and shot list with catalogue IDs, what a studio must film or model, and a code-rendered animatic.

### A storyboard only
> Using nusuk-motion, write the storyboard for a [length] film about [feature]: one idea per scene, shots of 1.5 to 3 seconds, and the catalogue ID of each motion. No render yet.

### Motion that may ship in the app
> Using nusuk-motion, which motion may ship in the app for [interaction], and at which M8 token? Only entries with an in-app value.

### Review the motion in a film or prototype
> Using nusuk-motion, review the motion in [file or link] against the rulebook: silence, dignified worship, the logo, trust, type and Arabic, tempo and Reduce Motion. List each finding with its rule and the fix.

### The Nusuk Companion in motion
> Using nusuk-motion, animate the Nusuk Companion in [moment]: the nudge entering above the bottom navigation, the hand-off into [service] and the step back to its mark, at M8's tokens, with Reduce Motion, one face from Figma's _Eyes and nothing moving at rest.

### Browse the catalogue
> Using nusuk-motion, show me the catalogue entries for [kinetic Arabic type, UI choreography, Nusuk rituals or another family] with their verdicts, and send the gallery page that plays them.

## Chains that use it

### From brief to handoff, with its film
> Using nusuk-feature-handoff, take [feature] to developer handoff; then, using nusuk-motion, make its 9:16 intro film from the prototype's screens.

### A Nusuk Companion moment, end to end
> Using the Nusuk DL, place the Nusuk Companion moment for [moment] in [service]; write its line with nusuk-content-writer and check it with nusuk-voice-rules; animate its three beats with nusuk-motion; then hand it off with nusuk-feature-handoff.
