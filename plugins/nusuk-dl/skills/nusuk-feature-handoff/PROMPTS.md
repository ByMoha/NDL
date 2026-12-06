# Prompts · `nusuk-feature-handoff`

Ready-to-paste prompts for `nusuk-feature-handoff`, one for each job it does. Replace the words in [brackets], attach what the prompt names, and send. Every prompt works in Arabic too. The whole library, for every skill in the plugin, is `PROMPTS.md` at the plugin's root.

## How to get good results

- **Name the skill first** when two could fit: "Using nusuk-dx, …". The DL skill answers to "Using the Nusuk DL, …".
- **Give the source.** A Figma link with its node id beats a screenshot, and a screenshot beats a description. Figma is the source of truth: Claude mirrors it and raises conflicts as questions.
- **New work starts with the intake** (DL-43). Claude asks only what changes the build, and the empty fields of the task's row in the Notion DX Tracker. Answer them, or say "assume, and mark the assumptions".
- **Ask for the evidence.** "Done", "fixed" and "matches Figma" come with a screenshot, a measurement or a file read from the same pass; ask for it when it is missing.
- **Expect Proposed.** Anything the DL does not have comes back labelled Proposed, with the request to the DL Manager drafted.
- **Faith text comes from you.** Claude never sources an ayah or a hadith and never gives a ruling: paste the approved text with its source.
- **Several skills, one prompt.** A job that spans skills can name them all, as the chains at the end of the library do.

## `nusuk-feature-handoff` · from brief to developer handoff

**Use it for:** taking a Nusuk feature from a brief or a Figma file to what the iOS and Android teams build from.

**Give it:** the brief or the Figma link, the DX Tracker row, and what is already decided.

**You get:** four linked outputs in order: the Project Canvas, a clickable DL prototype, a gaps questionnaire with proposed answers, and the native handoff page with its quality gates.

### The whole run from a brief
> Using nusuk-feature-handoff, take [feature] from this brief to developer handoff: [brief]. Run the intake, then the Project Canvas, the clickable prototype, the gaps questionnaire with proposed answers, and the iOS and Android handoff page.

### The whole run from a Figma file
> Using nusuk-feature-handoff, hand off [feature] from this Figma file as it is: [link]. One stage per frame with its node id, conflicts as numbered design questions, then the questionnaire and the handoff page.

### Only the Project Canvas
> Using nusuk-feature-handoff, write the Project Canvas for [feature]: problem, people, scope in and out, the success metric with its guardrail, risks and unknowns. Read the DX Tracker row first.

### Only the gaps questionnaire
> Using nusuk-feature-handoff, build the gaps questionnaire for [feature] from its prototype: everything the prototype invented, pre-answered from the platform decisions register where it can be.

### Handoff sections for one screen
> Using nusuk-feature-handoff, write for the [screen]: the acceptance criteria (Given / When / Then), the API contract with a sample payload, the analytics events, and the string table (key, Arabic, English, notes).

### Hand off a Nusuk Companion moment
> Using nusuk-feature-handoff, write the handoff block for the Nusuk Companion moment in [service]: beat, hat, place, form and face, the deep link and the state it fills, when it steps back, its Arabic and English line, and the iOS and Android notes. Mark anything Proposed.

### The answers are in
> The answers to the [feature] questionnaire are in. Using nusuk-feature-handoff, replace the assumptions in the handoff with the decisions, record the approved platform-level answers in the register, and update the prototype where an answer changes it.

## Chains that use it

### From brief to handoff, with its film
> Using nusuk-feature-handoff, take [feature] to developer handoff; then, using nusuk-motion, make its 9:16 intro film from the prototype's screens.

### A Nusuk Companion moment, end to end
> Using the Nusuk DL, place the Nusuk Companion moment for [moment] in [service]; write its line with nusuk-content-writer and check it with nusuk-voice-rules; animate its three beats with nusuk-motion; then hand it off with nusuk-feature-handoff.
