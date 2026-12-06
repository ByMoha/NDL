# Nusuk motion rulebook (Proposed)

How Nusuk films and motion are made: the principles, the method, the rules, and what the reference reel taught. Sources in `sources.md`.

## 1 · Principles

Leo's article (`sources.md`) reads Apple's product films through the three words of Mike Markkula's 1977 Apple marketing philosophy. They hold for Nusuk with one change of weight: our people come for a sacred purpose, so empathy and dignity come before polish.

- **Empathy: the person first, the product second.** Before any frame, answer three questions in the person's own terms: who is this for, what are they worried about or tired of, and how does the feature answer that. A Golf Carts film starts with the pilgrim who cannot walk the tawaf, not with a date picker.
- **Focus: less is more.** One idea per scene. Key objects centred. One font, a consistent background, two accent colours at most. Every animation shows a real feature; motion that only decorates is cut.
- **Impute: people judge by the presentation.** Craft is the message: exact tokens, real components, frame-exact timing, Arabic that reads right. A film is not done until every frame of its contact sheet has been looked at. Code makes it repeatable; it does not make it good on its own.

## 2 · Method: ideation, then adaptation

**Ideation.** Write the brief (`brief-template.md`). Collect references (the reel in this skill's catalogue, competitors, the Nusuk visual system). Name the pattern you see in them (tempo, framing, how text arrives, how scenes join), then hold it against the person in the brief: what would they need, and what would put them off?

**Adaptation.** Write the film's rules before building, one line each, and keep them in the scene file's header:

- what you take from the references, and what you change (and why);
- the font and weights (IBM Plex Sans Arabic, Light and Regular);
- the colours: ink, ivory or white, and at most two accents from the DL palette;
- the background (one per film, or one per scene type);
- the animation style: which catalogue families, which tempo;
- the object: centred, the real DL component, one per scene;
- "every animation shows a real feature".

Then the storyboard (`storyboard-template.md`), then the scene.

## 3 · What the reference reel taught, and what Nusuk changes

Measured from the 2:50 screen recording (5 December 2026; `catalogue.md` has every motion with its timestamp):

| The reel | Nusuk |
|---|---|
| Median shot 0.6 s (Apple grid cells) to 2.0 s; grid cells cut every 0.4–1.4 s | Shots 1.5–3 s; grid cells hold 2–3 s and never cut on the same frame |
| Cuts on music beats | No melodic music: cut where a motion or a phrase ends (TR01) |
| Words land 60–100 ms apart, 180 ms each | The same for films; Arabic by whole words, entering from the right (NU09) |
| Blur-to-sharp titles 600–800 ms | Kept for films; never on in-app text (a 250 ms fade there) |
| Pushes of 30–45 % of the frame per second | Pushes of 1.2–1.4× over 0.8–1 s on the part of the interface that matters (CA03) |
| Grids of 2×2 and 3×3 (not 6) | 2×2 for four features, 2×3 or 3×2 for six, 3×3 for the app overview |
| Ranks, rewards, coins, cash, jackpots | Avoided (TY09, OB02, LP14); neutral counters, real progress, nothing money-led |
| Logos that spin, assemble or extrude | The Nusuk logo only fades in or is revealed by a mask; medallions and extrusions carry an icon or the eight-point star |

## 4 · Tempo and easing

- Films run 1.5–2× the app tokens: press 100 ms → 150–200 ms, UI 250 ms → 400–500 ms, page 400 ms → 600–800 ms (`NM.tok.film` = 1.75).
- Ease-out (0, 0, .2, 1) for arrivals, ease-in (.4, 0, 1, 1) for exits, ease-in-out (.4, 0, .2, 1) for moves (`NM.ease.out`, `.in`, `.inOut`). `settle` allows one small overshoot (needles, pins); never on worship content.
- A scene holds its last state at least 0.5 s before a cut, so the eye lands.
- Stagger lists by 60–120 ms; never more than six items in one stagger.

## 5 · Frame, type and colour

- **Formats:** 16:9 (1920 × 1080), 9:16 (1080 × 1920), 1:1 (1080 × 1080), 4:5 (1080 × 1350). Keep text inside the 90 % title-safe area. In 9:16, keep key text between 12 % and 78 % of the height: social platforms put their own buttons on the right and at the bottom.
- **Type:** IBM Plex Sans Arabic only, Light 300 for display, Regular 400 for 20 px-equivalent and below (DL-38: no Medium, no SemiBold). Sizes from the short side of the frame (`K.title` sizes are fractions of it): titles 0.07–0.13, captions 0.024–0.034 of the height.
- **Colour:** ink `#070808`, ivory `#f5f5f5` or white, plus at most two accents per film from the DL palette (illumination gold, sacred teal, dome-of-prophet green, desert rose, sunset lilac, deep blue). Status colours mean status only.
- **Device:** the DL `Device` (402 × 874 screen) at 1.4–1.7× in 9:16; titles live inside the camera box so pushes never slide the device under them. Its status bar stays at **02:22** with the battery percentage (DL-45): never pass a `time` (Apple's 9:41 is not the DL's).

## 6 · Transitions

`cut` (default inside a feature), `blur` and `blurScale` (a change of topic), `fade`, `whipDir` (interface to interface only), `stair` (steps of a journey), `arch` (openers, Madinah features), `bloom` (into an illustration), `flood` (an opener into the first feature), `shrink` and `shrinkPoint` (end of a chapter), `push`. One transition family per film, two at most. Match cuts (TR05) when the same object continues.

## 7 · Sound and words

- No melodic music: the sound brand uses no melodic instruments, and silence is the default until its assets are produced. Then use only its own sounds: the M12 full sonic mnemonic with the logo moment (video intros, brand-film opens; 1.2–1.8 s, broadcast variant with a 0.5 s lead-in), the social intro and outro stings (E6, E7) and vocal or textural brand-film beds (E9). Never under recitation, and never the in-app sounds in a film.
- Narration only when the brief asks for it, in MSA, with burned-in Arabic captions (`NM.captions`); every on-screen word through `nusuk-content-writer` and `nusuk-voice-rules`.
- MSA, Western digits 0–9, no «تم», gender-safe placeholders (`nusuk-voice-rules`).

## 8 · Honesty and dignity

- Data on screen is real, or the film states that it is illustrative. An AI answer shown is one the service gives; demo answers stay neutral («إليك المواعيد المتاحة…»).
- No manufactured urgency: a countdown only for a real hold (NU19), scarcity only when true, no red or green alarm flashing (DA06, NU15, NU21).
- Nothing celebratory on a rite or its completion. Tawaf runs counter-clockwise (NU01, LP07). Sacred places stay abstract (rings, light, geometry) until the visual-system rules and Shariah review clear an illustration; never draw the Kaaba or the Haram skyline in code.
- No faces of pilgrims without consent; companions appear as initials or abstract dots (LP09, DA07, NU14).
- The logo: brand files only, fade or mask reveal, clear space kept; never rotated, assembled, extruded, outlined, shadowed or put in a shape.

## 9 · The avoid list and what to use instead

| Avoid | Why | Use instead |
|---|---|---|
| TY09 rank odometer | Ranks turn worship into a contest (M4) | TY08 neutral counters |
| DA04 candles and ticks | Trading cues | DA07 pins, DA03 bars |
| OB02 coin burst or rain | Money spectacle | Nothing: show the real outcome (NU05, NU06) |
| LP13 pixel dissolve | Game tone | TR06 blur crossfade |
| LP14 sunburst with cash | Gambling cues, a trust red line | Nothing |

## 10 · Accessibility (M10)

Anything interactive (gallery, prototypes, in-app): Reduce Motion removes parallax, auto-advance and travel; movement becomes a short fade; attention cues play once, under 5 s; loops only while a wait lasts. Films carry captions when they have narration, and no flashing above three times a second.
