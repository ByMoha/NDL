# QA before a film leaves

Run in this order. A film is not shared until every line is checked against its contact sheet and the MP4 itself.

## Technical

- [ ] `render.mjs` exits 0: fonts ok, library ok (or `--allow-no-library` on purpose), no scene errors.
- [ ] `ffprobe`: H.264, yuv420p, the right size and fps, duration as storyboarded.
- [ ] Frame purity: stills at three times match the same frames in the MP4 (`--stills`), and `tools/check.mjs` passes after any engine change.
- [ ] No black edge, no frame of an unbuilt scene, no blank image on a scene's first frame.

## The contact sheet (`--sheet 16` or more)

- [ ] One idea per scene; the object centred; nothing important outside the 90 % title-safe area (9:16: between 12 % and 78 % of the height).
- [ ] Titles never overlap the device (titles live in the camera box).
- [ ] Every shot 1.5–3 s; the last state holds at least 0.5 s before a cut.
- [ ] Grid cells never cut on the same frame; the first cell is top right.

## Rules

- [ ] Every motion is **use** or **adapt** in `catalogue.md`, with its *For Nusuk* note kept; no **avoid**.
- [ ] No melodic music; only sound-brand assets (M12 mnemonic with the logo moment, E6/E7 stings, E9 bed); narration has captions.
- [ ] Nothing celebratory on worship; tawaf counter-clockwise; sacred places abstract or approved.
- [ ] The logo from the brand files, faded or mask-revealed, clear space kept.
- [ ] No manufactured urgency; timers only for real holds; no red or green flashing; no flashing above three times a second.
- [ ] Data real or stated as illustrative; any AI answer is one the service gives.

## Words

- [ ] Every string reviewed with `nusuk-content-writer` and `nusuk-voice-rules`: MSA, Western digits, no «تم», service names as in Figma.
- [ ] Arabic animates by whole words and reads right to left; joins intact at every frame (check a still mid-entry).
- [ ] Light and Regular only.

## Delivery

- [ ] MP4, poster and contact sheet together, named `<feature>-<format>.mp4`.
- [ ] A line saying what is illustrative and what needs review (content, Shariah, scope).
