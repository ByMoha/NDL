# Using DL with Claude

Your team can make concepts, decks, prototypes and documents with Claude that follow DL.

## In decks and designs

When you ask Claude for a deck (Slides) or a design (Design), choose **Nusuk Design Language** as the design system. Claude reads this system's README, tokens, components and assets and builds with them: the gold, Ink and white palette, IBM Plex Sans Arabic, the pill buttons and 18px cards, the logo files and the illustration pages.

Good asks:

- "Make a 10-slide deck for the Rawdah booking redesign using the Nusuk Design Language. Arabic first, English on the same slide."
- "Design three concepts for the Umrah journey home screen with Nusuk DL components: Toolbar, StartJourney, RequestCard, TabBar."
- "Prototype the payment-failed flow with the StatusSheet and NoticeBar, in Dome of the Prophet dark."
- "Build a Madinah landing from the `rawdah-landing` template: keep the section order, swap the content, drop the playlist."

## Starting from a template

Ask for the kind of screen, not for a copy of another product's screen. Claude picks the template contract by job, fills its spaces from the allowed lists and covers the states.

- "Design the booking details page for museum tickets from the `booking-details` contract, all five states, Arabic and English."
- "Which template fits a screen where people choose a visit day and an exact time? Build it for the Quba mosque visit."
- "Review this cart against the `cart` contract and list what breaks a forbidden line."

If nothing fits, Claude says so and returns the screen as *Proposed* with a draft contract.

## With the plugin

Install the **nusuk-dl** plugin (17 November 2026, DL-42): an owner syncs it once from GitHub for the organization, or anyone uploads `nusuk-dl.plugin` in Customize › Plugins › Add › Upload plugin. Its **nusuk-design-language** skill carries the DESIGN.md (root plus modules, also in this system as `DESIGN.md`): the rules, tokens, component map, patterns and templates, writing rules, ethics and quality gates, and tells Claude to read this system first. With it installed, Claude:

- classifies the feature (intent or desire, which realm) before drawing;
- uses only DL tokens and components, in Arabic and English, RTL;
- refuses dark patterns, fake scarcity, streaks and worship scoring;
- names the KPI pillar and the guardrail metric;
- starts a known kind of screen from its template contract and checks the forbidden lines;
- runs the eight quality gates before it calls something done.

## In code

Load `tokens.css`, `components/bundle.css`, React 18 and `components/bundle.js`, then use `window.NDL.Button`, `NDL.TextField` and the rest. Set `data-theme` on `<html>` (`gold-light`, `gold-dark`, `green-light`, `green-dark`, `lavender-light`, `lavender-dark`) and `dir="rtl"` for Arabic.

## What Claude must not do

Change DL itself, invent components and present them as official, restyle components to fit copy, or reproduce the logo by hand. Anything new is labelled *Proposed* and goes through the contribution flow.

**Edits between releases go in `UNRELEASED.md` (18 November 2026).** Any session that publishes to the design system page outside the release chat (a comment-thread fix, a chat-lane round, a quick code change) adds an entry to `project/UNRELEASED.md` in the same publish: date and time, what changed and why, every file it touched, the Figma file, and the iOS and Android impact. It does not edit the change log, release notes, the DESIGN.md version or the migrations: the next release reads `UNRELEASED.md`, ships those changes to every output and empties it. A release does not start while an edit is missing from it.

**Learnings and downloads (27 November 2026).** A correction the DL Advisor confirms in a working chat is logged the same way, as a `Learnings` entry in `UNRELEASED.md` (one line per rule); working chats never edit DESIGN.md, the skills or the plugin. A session that ships a developer handoff zip between releases uploads it beside the one the guide links and trashes nothing: only a release points the guide at a new zip and trashes the old ones, after opening the linked file to check it is live.

## Prompts for every skill (6 December 2026)

The **Prompt library** (`17-prompt-library.md` in this system) has ready-to-paste prompts for all eighteen skills in the plugin, one for each job a skill does, with what to give it and what comes back, and chains that use several skills at once. The same library is `PROMPTS.md` at the plugin's root, each skill folder carries its own part as `PROMPTS.md`, the DL skill reads it as `reference/prompts.md`, and the DL guide › Design system shows every prompt with a Copy button.

## The other skills in the plugin (17 November 2026; all seventeen since 6 December 2026)

The plugin installs these with the DL skill. They cover what the DL does not; the DL still decides tokens, components, placement and the never-ship list, and where a general skill and a Nusuk rule disagree, the Nusuk rule wins.

| Task | Use with this skill | What it adds |
|---|---|---|
| Heuristic evaluation, research plan, behavioural model, metrics | `nusuk-dx` | The DX team's method: S0–S4 and E0–E4, Nielsen and Rams lenses, report template, 3Ms. The DL's WCAG floor (2.2 AA, 48 targets) overrides its older 2.1 / 44 line |
| Arabic or English copy, notifications, store replies | `nusuk-ux`, `nusuk-voice-rules`, `nusuk-content-writer` | The writing guide in full. M6 › House rules records where they disagreed: adverse outcomes are agentless and never use تم («أُلغي حجزك») |
| Illustrations and campaign art | `nusuk-visual-system` (with its 18 reference paintings) | The watercolour painting language, colour discipline and the create, refine and QA steps (M7) |
| A feature from brief to developer handoff | `nusuk-feature-handoff` | Project Canvas, a clickable DL prototype, the gaps questionnaire and the iOS and Android handoff page |
| Feature intro films, grid reels, the app overview film, motion studies, which motion may ship in the app | `nusuk-motion` (Proposed, 6 December 2026, DL-48) | A frame-exact engine with 104 presets for the 114 usable motions of its catalogue (kinetic Arabic type, UI choreography, data, camera, light, transitions, brand moments, Nusuk rituals), real DL components in a `Device`, an MP4 renderer, templates, the rulebook (no melodic music, nothing celebratory on worship, the logo never animated in parts) and the in-app subset on M8's tokens |
| A full accessibility audit | `accessibility-audit` | The five-layer audit (automated, keyboard, screen reader, visual, flow) behind the M10 floor |
| A structured design critique | `design-critique` | Heuristics, UX laws, pattern and excise reviews; M13 › Critique and review protocol sets the Nusuk scales and the closing lines |
| General microcopy method | `ux-writing` | Patterns and checklists for interface copy; Nusuk wording comes from the Nusuk skills and M6 |
| Rephrasing so text reads as written by a person | `humanizer` | Detects and rewrites AI-sounding prose; never for Quran, hadith or approved faith text |
| Native iOS motion and materials in a prototype | `apple-design` | Apple's fluid motion, springs, gestures and materials, translated for the web; DESIGN.md M13's values win |
| A prototype that feels installed on a phone | `mobile-native` | Safe areas, `dvh`, 16 px inputs, no tap highlight, overscroll; with the DL `StatusBar` at 02:22 and right-to-left by default |
| Stress-testing a screen or component | `break-ui` | Worst-case data behind a toggle, with Nusuk's cases: four-part Arabic names, Hijri dates, riyal amounts, long permit names, every status |
| Reviewing motion code | `review-animations` | A strict motion review; the DL's native values are deliberate and are not findings |
| Drags, swipes and sheets in a prototype | `gestures` | Tracking 1:1, velocity-seeded release, interruptible sheets; the DL-44 sheet motion and mirrored directions in Arabic win |
| Capturing the DL Advisor's corrections as rules | `learn-taste` | Only his own corrections count; approved rules go to `UNRELEASED.md` › Learnings, and the next release folds them in |

Outside the plugin, install separately: `figma-use` (with `figma-generate-library`) for any change in Figma, and `swift-ios-skills` with `figma-swiftui` for native iOS code in a handoff; the DL tokens and M11 win.

*Mirrors the DL skill's SKILL.md › §10.*
