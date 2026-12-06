# Prompts · `accessibility-audit`

Ready-to-paste prompts for `accessibility-audit`, one for each job it does. Replace the words in [brackets], attach what the prompt names, and send. Every prompt works in Arabic too. The whole library, for every skill in the plugin, is `PROMPTS.md` at the plugin's root.

## How to get good results

- **Name the skill first** when two could fit: "Using nusuk-dx, …". The DL skill answers to "Using the Nusuk DL, …".
- **Give the source.** A Figma link with its node id beats a screenshot, and a screenshot beats a description. Figma is the source of truth: Claude mirrors it and raises conflicts as questions.
- **New work starts with the intake** (DL-43). Claude asks only what changes the build, and the empty fields of the task's row in the Notion DX Tracker. Answer them, or say "assume, and mark the assumptions".
- **Ask for the evidence.** "Done", "fixed" and "matches Figma" come with a screenshot, a measurement or a file read from the same pass; ask for it when it is missing.
- **Expect Proposed.** Anything the DL does not have comes back labelled Proposed, with the request to the DL Manager drafted.
- **Faith text comes from you.** Claude never sources an ayah or a hadith and never gives a ruling: paste the approved text with its source.
- **Several skills, one prompt.** A job that spans skills can name them all, as the chains at the end of the library do.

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

## Chains that use it

### A full review of one screen
> Review [screen] with the Nusuk DL, then run accessibility-audit and break-ui on it. One report, each finding labelled with the skill that found it, sorted by severity.
