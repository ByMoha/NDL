# Prompts · `nusuk-design-language`

Ready-to-paste prompts for `nusuk-design-language`, one for each job it does. Replace the words in [brackets], attach what the prompt names, and send. Every prompt works in Arabic too. The whole library, for every skill in the plugin, is `PROMPTS.md` at the plugin's root.

## How to get good results

- **Name the skill first** when two could fit: "Using nusuk-dx, …". The DL skill answers to "Using the Nusuk DL, …".
- **Give the source.** A Figma link with its node id beats a screenshot, and a screenshot beats a description. Figma is the source of truth: Claude mirrors it and raises conflicts as questions.
- **New work starts with the intake** (DL-43). Claude asks only what changes the build, and the empty fields of the task's row in the Notion DX Tracker. Answer them, or say "assume, and mark the assumptions".
- **Ask for the evidence.** "Done", "fixed" and "matches Figma" come with a screenshot, a measurement or a file read from the same pass; ask for it when it is missing.
- **Expect Proposed.** Anything the DL does not have comes back labelled Proposed, with the request to the DL Manager drafted.
- **Faith text comes from you.** Claude never sources an ayah or a hadith and never gives a ruling: paste the approved text with its source.
- **Several skills, one prompt.** A job that spans skills can name them all, as the chains at the end of the library do.

## `nusuk-design-language` · the Nusuk DL

**Use it for:** any Nusuk concept, deck, screen, prototype, copy or UI code: tokens, components, patterns, template contracts, placement, the red lines, the Nusuk AI chat and the iOS and Android values.

**Give it:** the service and the screen, its state, the Figma link or a screenshot, and who it is for.

**You get:** the classification, the contract or pattern it picked and why, the design built from DL components in the Device frame, the metric with its guardrail, and the gate check. Anything new comes back Proposed.

### Which skill fits a task
> Which skill in the Nusuk plugin fits [task], and what should I give it? Answer from the plugin's prompt library.

### Classify and place a feature before any layout
> Using the Nusuk DL, classify [feature] before any layout: intent or desire, realm, the behavioural pattern and the symptom it answers, and its placement (desire state, journey step, mindset, band and P-level). Name the modules you used.

### Design a screen from its template contract
> Using the Nusuk DL, design the [screen] of [service] in its [state] state. Pick the template contract by job and say why, fill each space only from its allowed list, and build it from DL components inside the Device frame, Arabic first.

### Find the template contract for a kind of screen
> Which Nusuk DL template contract fits a screen where a pilgrim [does what]? Compare the two closest against their useFor and notFor, and say plainly if none fits.

### Compose a landing page from patterns
> Using the Nusuk DL, compose the [service or city] landing page as a page model: sections in band order, each with its pattern, band, placement and DNA, and the JSON the CMS takes. Flag anything the bands or the sacred windows forbid.

### Decide where a service shows, and when
> Using the Nusuk DL's surface allocation, where should [service] show for [mindset] at [journey step]: its placement (P0 to P5), its band, the interrupt tier of a push, and what suppresses it?

### Prototype a flow that exists in Figma
> Using the Nusuk DL, build a clickable prototype of [flow] from this Figma page: [link]. One stage per frame with its node id, DL components only, native iOS motion, the Device with the 02:22 status bar. Raise every conflict with the DL as a numbered design question; don't fix it.

### Review a screen against the DL
> Using the Nusuk DL, review this screen: [Figma link or screenshot]. Strengths first, then each finding with the rule it breaks, why it matters for this pilgrim, the DL fix, severity S0–S4 and ease E0–E4. Close with what's strong, what's weak or missing, and how you'd sharpen it.

### Check an idea against the red lines
> Check this idea against the Nusuk DL's red lines (M4): [idea]. Say which lines it touches and why, and give me the version that stays inside them.

### Exact values for a component
> Using the Nusuk DL, give me the exact values of [component] at [size] in its [state] state: height, padding, radius, type style and every colour token, in gold light and gold dark. Read them from the tokens, not from memory.

### iOS and Android code
> Using the Nusuk DL, write [component] in SwiftUI and Jetpack Compose from NusukTokens.swift and NusukTokens.kt: no raw values, the 48 tap target, right-to-left behaviour and the accessibility names.

### A web prototype with the coded components
> Using the Nusuk DL's coded components, build [screen] as one web page: tokens.css, bundle.css, React 18 and bundle.js, dir="rtl" and data-theme="[gold-light]". NDL components only; list any part that is Proposed.

### A Nusuk AI chat answer
> Using the Nusuk DL's chat lane, build the Nusuk AI answer to "[question]": the chat exports for the question and the answer, the AI tab bar, one question per bubble. Say which parts are Proposed.

### Place a Nusuk Companion moment
> Using the Nusuk DL, decide whether [moment] in [service] is a Nusuk Companion moment: which beat (nudge, hand off or step back), which hat, where it sits (the Nudge above the bottom navigation, a section header's NusukBot, or the chat lane) and which form (Makkah, Madinah or Muslim). Check it against the five things the Companion refuses to be, then build it from DL components.

### Something the DL doesn't have
> The Nusuk DL has no component for [need]. Build it as Proposed with DL tokens only, and draft the request: name, need, evidence of reuse, use cases, where not to use it, requirements, accessibility and tokens.

### Is this a known Figma defect?
> In [component], [value] looks wrong. Is it a Figma defect the Nusuk DL logs and the code copies on purpose? Give me the known-issue ID and the rule the code follows.

### What changed since a version
> What changed in the Nusuk DL since [version or date] that affects [iOS, Android or web]? List the migrations and every old-to-new name.

### Library updates in a Figma file
> In this Figma file, [link], which instances are behind the Nusuk DL library? List the ones that can take the update without losing text, properties or overrides. Don't change the file.

## Chains that use it

### A full review of one screen
> Review [screen] with the Nusuk DL, then run accessibility-audit and break-ui on it. One report, each finding labelled with the skill that found it, sorted by severity.

### A prototype that feels native
> Build [flow] with the Nusuk DL; then make it feel installed with mobile-native, apple-design and gestures, and review its motion with review-animations.

### A Nusuk Companion moment, end to end
> Using the Nusuk DL, place the Nusuk Companion moment for [moment] in [service]; write its line with nusuk-content-writer and check it with nusuk-voice-rules; animate its three beats with nusuk-motion; then hand it off with nusuk-feature-handoff.
