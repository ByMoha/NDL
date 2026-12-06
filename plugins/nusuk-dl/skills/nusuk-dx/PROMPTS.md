# Prompts · `nusuk-dx`

Ready-to-paste prompts for `nusuk-dx`, one for each job it does. Replace the words in [brackets], attach what the prompt names, and send. Every prompt works in Arabic too. The whole library, for every skill in the plugin, is `PROMPTS.md` at the plugin's root.

## How to get good results

- **Name the skill first** when two could fit: "Using nusuk-dx, …". The DL skill answers to "Using the Nusuk DL, …".
- **Give the source.** A Figma link with its node id beats a screenshot, and a screenshot beats a description. Figma is the source of truth: Claude mirrors it and raises conflicts as questions.
- **New work starts with the intake** (DL-43). Claude asks only what changes the build, and the empty fields of the task's row in the Notion DX Tracker. Answer them, or say "assume, and mark the assumptions".
- **Ask for the evidence.** "Done", "fixed" and "matches Figma" come with a screenshot, a measurement or a file read from the same pass; ask for it when it is missing.
- **Expect Proposed.** Anything the DL does not have comes back labelled Proposed, with the request to the DL Manager drafted.
- **Faith text comes from you.** Claude never sources an ayah or a hadith and never gives a ruling: paste the approved text with its source.
- **Several skills, one prompt.** A job that spans skills can name them all, as the chains at the end of the library do.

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

## Chains that use it

### A mechanic, judged and then written
> Using nusuk-dx, decide whether [mechanic] may ship in [feature]; if it may, write its strings with nusuk-ux and check them with nusuk-voice-rules.
