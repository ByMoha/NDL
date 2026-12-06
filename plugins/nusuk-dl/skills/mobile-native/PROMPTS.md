# Prompts · `mobile-native`

Ready-to-paste prompts for `mobile-native`, one for each job it does. Replace the words in [brackets], attach what the prompt names, and send. Every prompt works in Arabic too. The whole library, for every skill in the plugin, is `PROMPTS.md` at the plugin's root.

## How to get good results

- **Name the skill first** when two could fit: "Using nusuk-dx, …". The DL skill answers to "Using the Nusuk DL, …".
- **Give the source.** A Figma link with its node id beats a screenshot, and a screenshot beats a description. Figma is the source of truth: Claude mirrors it and raises conflicts as questions.
- **New work starts with the intake** (DL-43). Claude asks only what changes the build, and the empty fields of the task's row in the Notion DX Tracker. Answer them, or say "assume, and mark the assumptions".
- **Ask for the evidence.** "Done", "fixed" and "matches Figma" come with a screenshot, a measurement or a file read from the same pass; ask for it when it is missing.
- **Expect Proposed.** Anything the DL does not have comes back labelled Proposed, with the request to the DL Manager drafted.
- **Faith text comes from you.** Claude never sources an ayah or a hadith and never gives a ruling: paste the approved text with its source.
- **Several skills, one prompt.** A job that spans skills can name them all, as the chains at the end of the library do.

## `mobile-native` · a prototype that feels installed

**Use it for:** the small fixes that make a web prototype feel native on a phone: safe areas, dvh, 16 px inputs, no tap highlight, overscroll, right-to-left, and the DL StatusBar at 02:22.

**Give it:** the prototype, and the phone it misbehaves on.

**You get:** each symptom with its cause and fix, and a baseline that holds on real hardware.

### Make it feel installed
> Using mobile-native, make this prototype feel installed on a phone: [file]. Safe areas, dvh, 16 px inputs, no tap highlight, overscroll, right-to-left, and the DL StatusBar at 02:22.

### Fix a symptom
> Using mobile-native, on [phone] this prototype [zooms into the inputs, puts content under the notch, keeps hover after a tap]. Find the cause and fix it.

## Chains that use it

### A prototype that feels native
> Build [flow] with the Nusuk DL; then make it feel installed with mobile-native, apple-design and gestures, and review its motion with review-animations.
