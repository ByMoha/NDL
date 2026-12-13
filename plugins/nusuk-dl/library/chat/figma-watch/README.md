# Figma watch · 💬 Chat UI + 🧑‍🚀 Nusuk Companion (Bilal)

Since 13 December 2026, every update to these two Figma files is captured and carried into the chat code and docs. The two files are one content lane: the Companion file is the DL source for Bilal, and Chat UI uses Bilal everywhere.

| File | Key | What it holds |
|---|---|---|
| 💬 Chat UI | `b2JRq5iuFo8rvl354ggpjR` | Chat components, conversation flows, widgets, Screen closure, and local copies of Bilal (still named "Nusuk Bot") |
| 🧑‍🚀 Nusuk Companion | `YGxfKOOJZt2WjLGE0AaAnZ` | **Bilal** (72465:49: Makkah, Madina, Muslim), **Bilal Messages** (72526:538), Companion BG (72494:1237), _Eyes (72465:56), _Eye (72492:65); 🛝 Playground page with the expression sheet and use cases |

## Why fingerprints
Figma's plugin API has no edit history, and new node ids only reveal *added* layers. Edits to existing layers (text, colour, spacing, radius, variant swaps) were missed before. `fingerprint.js` hashes everything that renders in each component and top-level frame, so any edit changes a hash.

## Files
- `fingerprint.js`: read-only Figma script. Run it with `use_figma`, unchanged except the first line: `const PART = 'components'` and then `'frames'`. Chat UI needs the two parts as two calls; the Companion file can be run with either part per call.
- `baseline.json`: the last accepted state of both files (ids → hash + name).
- `diff.py`: `python3 diff.py baseline.json new.json [--update]` prints a Markdown report of added, removed, changed and renamed components and frames, page changes and Change Log edits. It exits 1 when something changed.

## The check (daily, and whenever Moha says he updated Figma)
1. Run `fingerprint.js` four times: Chat UI `components`, Chat UI `frames`, Companion `components`, Companion `frames`.
2. Build `new.json` in the same shape as `baseline.json`. Run `python3 diff.py baseline.json new.json`.
3. If nothing changed, stop and report "no Figma changes".
4. If something changed, do the full pass for each changed item. The pass follows `chat/README.md` and the DL release runbook:
   - read the node, update `nk-chat.js`, `nk-chat.css` and `nk-chat.tokens.css`;
   - update the gallery case, the changelog and a migration file;
   - regenerate `dl-contribution` (`node tools/build-dl-package.js`) and run `node tools/audit-dl.js`;
   - render-test.
5. Publish everywhere in the same pass:
   - the gallery artifact `a14f5650-c613-4b92-939c-540e030f7718`;
   - the DL artifact chat lane `29ee236a-e7c6-497b-a484-f652160d216f`, with an `UNRELEASED.md` entry carrying the Figma URL;
   - the plugin repo ByMoha/NDL: library and reference copies, cards, migrations, both DESIGN.md M9C copies, and a version bump;
   - the handoff zip on Drive, where only the latest file is kept and older ones are trashed, never deleted;
   - send Moha `nusuk-dl.plugin`.
6. Run `diff.py --update`, then commit `baseline.json` with the release.

## Rules that stay true
- Figma is the source of truth: code follows it, and Figma problems are reported, not fixed in Figma.
- Bilal: the code names stay `Bot` and `BotNote`; `NusukChat.Bilal`, `NusukChat.BilalNote` and `NusukChat.CHARACTER` are the named entry points. The accessible name is «بلال» / "Bilal".
- Never publish `project/api/…`, `project/tokens.css` or `project/manifest.json` from the chat lane.
