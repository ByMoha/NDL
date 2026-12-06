# Prompts · `nusuk-visual-system`

Ready-to-paste prompts for `nusuk-visual-system`, one for each job it does. Replace the words in [brackets], attach what the prompt names, and send. Every prompt works in Arabic too. The whole library, for every skill in the plugin, is `PROMPTS.md` at the plugin's root.

## How to get good results

- **Name the skill first** when two could fit: "Using nusuk-dx, …". The DL skill answers to "Using the Nusuk DL, …".
- **Give the source.** A Figma link with its node id beats a screenshot, and a screenshot beats a description. Figma is the source of truth: Claude mirrors it and raises conflicts as questions.
- **New work starts with the intake** (DL-43). Claude asks only what changes the build, and the empty fields of the task's row in the Notion DX Tracker. Answer them, or say "assume, and mark the assumptions".
- **Ask for the evidence.** "Done", "fixed" and "matches Figma" come with a screenshot, a measurement or a file read from the same pass; ask for it when it is missing.
- **Expect Proposed.** Anything the DL does not have comes back labelled Proposed, with the request to the DL Manager drafted.
- **Faith text comes from you.** Claude never sources an ayah or a hadith and never gives a ruling: paste the approved text with its source.
- **Several skills, one prompt.** A job that spans skills can name them all, as the chains at the end of the library do.

## `nusuk-visual-system` · watercolour illustration

**Use it for:** creating, refining and reviewing Nusuk watercolour illustrations against the 18 approved reference paintings: one focal subject, few painted planes, the reference blue, soft gold.

**Give it:** the subject, where it goes (screen, campaign, format), the closest approved scene, and the file when you are refining one.

**You get:** the artwork beside its references with a short QA record; a colour-only or position-only change stays local. It paints only with an image tool that takes the references, and says so when none is available.

### Paint a new illustration
> Using nusuk-visual-system, paint [subject] for [screen or campaign] at [format: full screen 9:20, half screen 9:10, thumbnail 16:9]. Take the closest approved scene for the composition and Makkah City (SEL-09) for the blue, and show it beside its references.

### Refine one change at a time
> Using nusuk-visual-system, refine this illustration: [file]. Change only [what]; keep the crop, pose, scale and layout, and show before and after.

### Match the blue
> Using nusuk-visual-system, bring the blue of this painting to the reference set without changing its light and dark values, composition or detail: [file].

### Review an artwork
> Using nusuk-visual-system, review this artwork against the approved set: [file]. One focus, economical construction, intact geometry, soft supporting forms, natural lost edges and the colour. Say what fails and why.

### Pick from the library first
> Which approved Nusuk illustration fits [screen or moment]? Show the two closest, and what would have to change before a new one is painted.

### Keep the Nusuk Companion out of the painting
> Using nusuk-visual-system, review [artwork or brief] for the Nusuk Companion: it is never painted, given a body or used as decoration in a scene. Say where the screen's own Companion mark sits instead.
