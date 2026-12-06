# Prompts · `gestures`

Ready-to-paste prompts for `gestures`, one for each job it does. Replace the words in [brackets], attach what the prompt names, and send. Every prompt works in Arabic too. The whole library, for every skill in the plugin, is `PROMPTS.md` at the plugin's root.

## How to get good results

- **Name the skill first** when two could fit: "Using nusuk-dx, …". The DL skill answers to "Using the Nusuk DL, …".
- **Give the source.** A Figma link with its node id beats a screenshot, and a screenshot beats a description. Figma is the source of truth: Claude mirrors it and raises conflicts as questions.
- **New work starts with the intake** (DL-43). Claude asks only what changes the build, and the empty fields of the task's row in the Notion DX Tracker. Answer them, or say "assume, and mark the assumptions".
- **Ask for the evidence.** "Done", "fixed" and "matches Figma" come with a screenshot, a measurement or a file read from the same pass; ask for it when it is missing.
- **Expect Proposed.** Anything the DL does not have comes back labelled Proposed, with the request to the DL Manager drafted.
- **Faith text comes from you.** Claude never sources an ayah or a hadith and never gives a ruling: paste the approved text with its source.
- **Several skills, one prompt.** A job that spans skills can name them all, as the chains at the end of the library do.

## `gestures` · drags, swipes and sheets

**Use it for:** drags, swipes and sheets that follow the finger 1:1, release with the finger's velocity and can be caught mid-motion. The DL-44 sheet motion and mirrored directions in Arabic win.

**Give it:** the prototype and the gesture.

**You get:** the gesture built or fixed, with a tap alternative for every drag (WCAG 2.5.7).

### Swipe a card to reveal its actions
> Using gestures, build swipe-to-reveal on the Member Card in [prototype]: 1:1 tracking, velocity on release, interruptible, mirrored in Arabic, with a tap alternative.

### Fix a sheet
> Using gestures, fix the sheet in [prototype]: it [jumps when released, can't be caught mid-motion, doesn't follow the finger]. Keep the DL sheet motion (500 ms, cubic-bezier(.32,.72,0,1)).

## Chains that use it

### A prototype that feels native
> Build [flow] with the Nusuk DL; then make it feel installed with mobile-native, apple-design and gestures, and review its motion with review-animations.
