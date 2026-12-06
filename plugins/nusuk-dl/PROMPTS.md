# Prompt library

Ready-to-paste prompts for every skill in the `nusuk-dl` plugin, one for each job a skill does. Replace the words in [brackets], attach what the prompt names (a Figma link with its node, a screenshot, a file), and send. Claude opens the right skill by itself when a task is about Nusuk; naming the skill at the start, as these prompts do, makes sure. Every prompt works in Arabic too.

The same library ships in the plugin (`PROMPTS.md` at its root, and each skill's own `PROMPTS.md` with its part), in the DL skill, in this design system and in the DL guide › Design system. A release that adds a skill or changes what one does updates it.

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

## `nusuk-dx` · the DX practice

**Use it for:** designing, evaluating and writing Nusuk experiences as one workflow: shaping a feature, heuristic reviews, why something underperforms, what to measure, and whether a nudge, streak, reminder or deadline may ship at all.

**Give it:** the screen, flow or feature, the symptom or the goal, and any data you have.

**You get:** findings labelled by lane (designing, writing, evaluating) with severity S0–S4 and ease E0–E4, the behavioural model in five parts, metrics with their guardrails, and the honest version of any mechanic it turns down.

### Shape a feature that doesn't exist yet
> Using nusuk-dx, shape [feature]: intent or desire, the behavioural pattern in five parts (Why, What, How, Where, Validate), the meaningful action it adds to WMA/WAU, the success metric with its guardrail, and the ethics check. Then the key strings and a pre-ship check.

### Heuristic evaluation
> Using nusuk-dx, evaluate [screen or flow]: Nielsen's ten and Rams' ten read against Nusuk's realities, each finding labelled by lane with severity S0–S4 and ease E0–E4, in the team's report template.

### Why it underperforms
> Using nusuk-dx, [feature] has [symptom: low adoption, drop-off at a step, people stop after one use]. Run the diagnostic router: the suspect pattern, the interface evidence to collect, and what to measure next.

### May this mechanic ship?
> Using nusuk-dx, can we add a [streak, countdown, leaderboard, reminder or badge] to [feature]? Run the standing test from the ethical limits; if it fails, give me the honest version that reaches the same goal.

### What to measure
> Using nusuk-dx, define the measurement for [feature]: the meaningful action and its threshold, the KPI pillar, the success metric with a target, the guardrail, the cohorts, and the analytics events.

### Audit a whole service
> Using nusuk-dx, audit the whole [service] experience from these screens: [files or links]. Evidence first, then copy and terminology, then structural findings, reported separately so each goes to its owner.

### Choose a research method
> Using nusuk-dx, which research method answers [question], given [constraints: time, access to pilgrims, the season]? Give me the plan: the method, the participants, an outline of the script, and the decision it informs.

## `nusuk-ux` · interface copy

**Use it for:** Arabic and English interface copy in Nusuk's editorial conventions: buttons, forms, messages, notifications and short in-app descriptions, in booking flows and worship screens. Not articles or long guides.

**Give it:** the flow, the component, the state and the language, and the facts the copy must carry.

**You get:** the recommended copy first, Arabic and English aligned on action, cause, timing and consequence, and what it flagged rather than guessed.

### Copy for a screen
> Using nusuk-ux, write the Arabic and English copy for the [screen] in [flow]: title, body, buttons and the [state] message. Arabic first; both must agree on action, cause, timing and consequence.

### One message for each way a booking ends
> Using nusuk-ux, write the messages for each way a [service] booking can end: cancelled by the person, cancelled for maintenance, missed, and an incomplete visit. Each gets its own title, body and action.

### Review strings
> Using nusuk-ux, review these strings: [paste]. Keep the original, put your recommended version first, and explain only the changes that matter.

### Translate and keep the keys
> Using nusuk-ux, translate these [Arabic or English] strings into [English or Arabic]: [paste or attach]. Keep IDs, order and placeholders, and list stale or doubtful source strings separately.

### A notification that stands alone
> Using nusuk-ux, write the push notification for [event] in Arabic and English. It must make sense without opening the app.

### A short service description
> Using nusuk-ux, write the in-app description of [service] in two sentences, Arabic and English, from these benefits only: [list].

## `nusuk-content-writer` · Nusuk content

**Use it for:** any content written in Nusuk's name, from the official writing guide: notifications, social posts, app store replies, campaigns, error messages and faith content. It works in Arabic first.

**Give it:** the content type, the language, and one line on the moment or the goal. It asks for anything missing in one go.

**You get:** the text in the guide's format, with notes and alternatives where they matter.

### A social post
> Using nusuk-content-writer, write an [Instagram or X] post in Arabic about [topic], for [audience or moment].

### Reply to an app store review
> Using nusuk-content-writer, reply to this app store review in [Arabic, English or both]: [review]. Courteous, and no promise the service can't keep.

### A campaign message set
> Using nusuk-content-writer, write the message set for [campaign]: headline, body and call to action, in Arabic and English, with no manufactured urgency.

### Faith content around an approved text
> Using nusuk-content-writer, write a short piece for [occasion] around this approved text: [ayah or hadith with its source]. Add no other scripture and no ruling.

### A notification set for a service
> Using nusuk-content-writer, write the Arabic notification set for [service]: the reminder, the update and the completion message.

### The Nusuk Companion's line
> Using nusuk-content-writer, write the Nusuk Companion's nudge for [moment] in Arabic and English under the [logistical or transactional] hat: what, when and one action, in one line, with no sale and no urgency. If the moment is spiritual or a rejection, say why it gets no Companion line.

### Bring a text back to the guide
> Using nusuk-content-writer, rewrite this text so it follows the Nusuk writing guide, and say what you changed: [text].

## `nusuk-voice-rules` · house rules for microcopy

**Use it for:** checking and fixing Arabic and English strings against Nusuk's house rules: who speaks in an adverse message, no manufactured urgency, dignity for people, gender-safe placeholders, the six Arabic plural forms and the recurring grammar checks. Use it with nusuk-ux.

**Give it:** the strings, with their placeholders as they are stored.

**You get:** each problem with the rule it breaks, and the corrected string beside it.

### Check strings against the house rules
> Using nusuk-voice-rules, check these strings: [paste]. Flag who speaks (we only for caring acts, adverse outcomes without an agent and never with تم), urgency, dignity, placeholders and grammar, with the corrected string beside each.

### The six Arabic plural forms
> Using nusuk-voice-rules, write all six Arabic plural forms (zero, one, two, few, many, other) of "[count] [noun]" in this sentence: [sentence]. Use positional tokens if the sentence has two values.

### Placeholders that carry a name
> Using nusuk-voice-rules, rewrite these strings so no verb agrees with a %s name: [paste].

### Is this urgency real?
> Using nusuk-voice-rules, is the urgency in this message real or manufactured: [text]? If it is manufactured, rewrite it as a plain fact.

### Messages about a person
> Using nusuk-voice-rules, write the lost-and-found messages for a person who was found, not an object, with the reunion wording, in Arabic and English.

### Check Nusuk Companion lines
> Using nusuk-voice-rules, check these Nusuk Companion lines against the house rules and their hat: [lines]. Flag any second message, narrated hand-off, self-introduction, urgency that isn't real, and praise or a tally on worship.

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

## `accessibility-audit` · WCAG 2.2 audit

**Use it for:** a full accessibility audit of a page, component, flow or prototype against WCAG 2.2, with code fixes. In Nusuk work the floor is DESIGN.md M10: AA, 48 targets, 44 only in the top bar.

**Give it:** the page, the prototype or the code.

**You get:** issues by severity, each with the WCAG criterion it breaks and its fix, and a report to attach to the handoff.

### A full audit
> Using accessibility-audit with the Nusuk floor (WCAG 2.2 AA, 48 targets, 44 only in the top bar), audit [page, flow or prototype]: automated, keyboard, screen reader, visual and flow layers. Each issue with its criterion, severity and code fix.

### A quick check in code review
> Using accessibility-audit, run the quick audit checklist on this component's code and give me the fixes: [paste or attach].

### Contrast in every theme
> Using accessibility-audit, check the contrast of [text or control] in all six Nusuk themes (gold, green and lavender, each light and dark) and say which pass AA.

### The report
> Using accessibility-audit, write the audit report for [feature] in its template, ordered by severity, ready to attach to the handoff.

## `design-critique` · structured critique

**Use it for:** heuristic, UX-law, pattern, information-architecture and excise reviews. In Nusuk work DESIGN.md M13 sets the protocol: strengths first, S0–S4 and E0–E4, and no named rule means taste.

**Give it:** the screen or flow, its fidelity, and the person's moment (calm, anxious, in a crowd).

**You get:** findings tied to a named principle, sorted by severity and ease, each with its fix.

### A structured critique
> Using design-critique with the Nusuk protocol, critique [screen]: context first, strengths, then each finding with the heuristic or UX law it breaks, severity S0–S4, ease E0–E4 and the fix.

### Count the excise
> Using design-critique, run an excise audit of [flow]: the taps that move the task forward against the taps that don't, and how to remove the difference.

### Information architecture
> Using design-critique, evaluate the information architecture of [menu or service]: labels, grouping, findability, and where people would look first.

### The five Krug checks
> Using design-critique, run the five Krug checks on [screen]: scanning, satisficing, self-evident, navigation and goodwill.

## `ux-writing` · microcopy method

**Use it for:** the general method for interface copy: the four standards (purposeful, concise, conversational, clear), patterns for buttons, errors, empty and success states, and the benchmarks. Nusuk wording itself comes from nusuk-ux, nusuk-voice-rules and M6.

**Give it:** the strings, or the states to write.

**You get:** copy edited against the standards and benchmarks, with the Nusuk wording rules on top.

### Edit against the four standards
> Using ux-writing, edit these strings to be purposeful, concise, conversational and clear, then apply the Nusuk wording rules from nusuk-ux: [paste].

### Every state of a screen
> Using ux-writing, draft the empty, loading, error and success states for [screen], then check them with nusuk-voice-rules.

### Consistency across a flow
> Using ux-writing, audit the microcopy of [flow] for consistency: the same action named the same way everywhere, buttons that name the outcome, and errors that say how to recover.

### Benchmarks
> Using ux-writing, check these strings against the benchmarks for [component]: sentence length, reading level and character limits.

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

## `apple-design` · Apple-style motion and materials

**Use it for:** making a prototype's motion and materials feel like iOS: response, direct manipulation, interruptibility, springs, momentum, rubber-banding and translucency. DESIGN.md M13's values win (30% and 10%, 35%, 500 ms, cubic-bezier(.32,.72,0,1)).

**Give it:** the prototype or the interaction.

**You get:** the changes, each with the principle behind it, inside the DL's values.

### Make a sheet or a push feel like iOS
> Using apple-design, make the [sheet or push transition] in this prototype feel like iOS: [file]. Interruptible, the finger's velocity handed on at release, rubber-banding at the edges; keep DESIGN.md's values (500 ms, cubic-bezier(.32,.72,0,1)).

### Review materials and depth
> Using apple-design, review the materials and depth in [prototype]: which layers should be translucent and which solid, and why, within the DL's Glass BG.

## `mobile-native` · a prototype that feels installed

**Use it for:** the small fixes that make a web prototype feel native on a phone: safe areas, dvh, 16 px inputs, no tap highlight, overscroll, right-to-left, and the DL StatusBar at 02:22.

**Give it:** the prototype, and the phone it misbehaves on.

**You get:** each symptom with its cause and fix, and a baseline that holds on real hardware.

### Make it feel installed
> Using mobile-native, make this prototype feel installed on a phone: [file]. Safe areas, dvh, 16 px inputs, no tap highlight, overscroll, right-to-left, and the DL StatusBar at 02:22.

### Fix a symptom
> Using mobile-native, on [phone] this prototype [zooms into the inputs, puts content under the notch, keeps hover after a tap]. Find the cause and fix it.

## `break-ui` · worst-case data

**Use it for:** breaking a component or screen with worst-case data behind a Demo data / Worst case toggle, with Nusuk's cases: four-part Arabic names, Hijri dates, riyal amounts, long permit names and every status.

**Give it:** the component or the screen.

**You get:** what broke with the fix for each, the decisions that are yours, and what held up.

### Break it
> Using break-ui, break [component or screen] with Nusuk's worst cases: four-part Arabic names, Hijri dates, riyal amounts, long permit names and every status. Put them behind a Demo data / Worst case toggle and report what broke.

### Break it and fix it
> Using break-ui, break [component] and fix everything that is not a decision for me.

### Only the worst-case data
> Using break-ui, data only: give me the worst-case fixture and the toggle for [component], without the report.

### Apply chosen fixes
> From the last break-ui report, fix [1 and 3] and check every state again.

## `review-animations` · strict motion review

**Use it for:** reviewing animation and motion code against a high craft bar. The DL's native values are deliberate and are not findings.

**Give it:** the code or the prototype.

**You get:** a findings table and a verdict.

### Review motion code
> Using review-animations, review the motion code in [file]: the findings table and a verdict. The DL's native values (M8, M13) are deliberate, not findings.

### One transition
> Using review-animations, check the [component] transition for interruptibility, easing, duration and Reduce Motion.

## `gestures` · drags, swipes and sheets

**Use it for:** drags, swipes and sheets that follow the finger 1:1, release with the finger's velocity and can be caught mid-motion. The DL-44 sheet motion and mirrored directions in Arabic win.

**Give it:** the prototype and the gesture.

**You get:** the gesture built or fixed, with a tap alternative for every drag (WCAG 2.5.7).

### Swipe a card to reveal its actions
> Using gestures, build swipe-to-reveal on the Member Card in [prototype]: 1:1 tracking, velocity on release, interruptible, mirrored in Arabic, with a tap alternative.

### Fix a sheet
> Using gestures, fix the sheet in [prototype]: it [jumps when released, can't be caught mid-motion, doesn't follow the finger]. Keep the DL sheet motion (500 ms, cubic-bezier(.32,.72,0,1)).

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

## Chains: several skills in one prompt

### From brief to handoff, with its film
> Using nusuk-feature-handoff, take [feature] to developer handoff; then, using nusuk-motion, make its 9:16 intro film from the prototype's screens.

### A full review of one screen
> Review [screen] with the Nusuk DL, then run accessibility-audit and break-ui on it. One report, each finding labelled with the skill that found it, sorted by severity.

### Copy from first draft to string table
> Write the copy for [flow] with nusuk-ux, check it with nusuk-voice-rules, and give me the string table: key, Arabic, English, notes.

### A prototype that feels native
> Build [flow] with the Nusuk DL; then make it feel installed with mobile-native, apple-design and gestures, and review its motion with review-animations.

### A mechanic, judged and then written
> Using nusuk-dx, decide whether [mechanic] may ship in [feature]; if it may, write its strings with nusuk-ux and check them with nusuk-voice-rules.

### A Nusuk Companion moment, end to end
> Using the Nusuk DL, place the Nusuk Companion moment for [moment] in [service]; write its line with nusuk-content-writer and check it with nusuk-voice-rules; animate its three beats with nusuk-motion; then hand it off with nusuk-feature-handoff.
