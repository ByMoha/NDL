# Prompts · `review-animations`

Ready-to-paste prompts for `review-animations`, one for each job it does. Replace the words in [brackets], attach what the prompt names, and send. Every prompt works in Arabic too. The whole library, for every skill in the plugin, is `PROMPTS.md` at the plugin's root.

## How to get good results

- **Name the skill first** when two could fit: "Using nusuk-dx, …". The DL skill answers to "Using the Nusuk DL, …".
- **Give the source.** A Figma link with its node id beats a screenshot, and a screenshot beats a description. Figma is the source of truth: Claude mirrors it and raises conflicts as questions.
- **New work starts with the intake** (DL-43). Claude asks only what changes the build, and the empty fields of the task's row in the Notion DX Tracker. Answer them, or say "assume, and mark the assumptions".
- **Ask for the evidence.** "Done", "fixed" and "matches Figma" come with a screenshot, a measurement or a file read from the same pass; ask for it when it is missing.
- **Expect Proposed.** Anything the DL does not have comes back labelled Proposed, with the request to the DL Manager drafted.
- **Faith text comes from you.** Claude never sources an ayah or a hadith and never gives a ruling: paste the approved text with its source.
- **Several skills, one prompt.** A job that spans skills can name them all, as the chains at the end of the library do.

## `review-animations` · strict motion review

**Use it for:** reviewing animation and motion code against a high craft bar. The DL's native values are deliberate and are not findings.

**Give it:** the code or the prototype.

**You get:** a findings table and a verdict.

### Review motion code
> Using review-animations, review the motion code in [file]: the findings table and a verdict. The DL's native values (M8, M13) are deliberate, not findings.

### One transition
> Using review-animations, check the [component] transition for interruptibility, easing, duration and Reduce Motion.

## Chains that use it

### A prototype that feels native
> Build [flow] with the Nusuk DL; then make it feel installed with mobile-native, apple-design and gestures, and review its motion with review-animations.
