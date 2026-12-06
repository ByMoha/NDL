# Sources and credits

## The article

Leo (@leomeethewoo), an X article on how Apple makes product videos, December 2026: https://x.com/leomeethewoo/status/2128915227790176319. It reads Apple's films through the three words of Mike Markkula's 1977 Apple marketing philosophy (empathy, focus, impute) and gives a two-step framework: ideation (who the film is for, competitors, a mood board, the pattern, checked against that person) and adaptation (define what differs, then write the rules: font, animation style, background, colours; for example one font, two colours, the object centred, every animation showing a real feature). It warns that a good product video is crafted, not generated in one prompt. `rulebook.md` paraphrases and adapts it; nothing here quotes it at length.

## The reference reel

A 2:50 screen recording shared on 5 December 2026 (1260 × 2736 at 60 fps; video area 1260 × 709): product-film reels for several apps and Apple, often as 2×2 and 3×3 grids. Method: scene cuts found by frame differencing, contact sheets per segment, and measurements of stagger, blur, push and tab timings (`catalogue.md` gives each motion its timestamp). Every motion seen was catalogued, including the simplest, with variants, a verdict for Nusuk and, where usable, a preset; the Nusuk additions (NU01–NU27) were written for the platform's own moments.

## Nusuk sources

- DESIGN.md: M4 (trust and behaviour), M8 (Foundations › Motion: 100 / 250 / 400 ms, the three curves, no resting loops), M10 (devices and accessibility: Reduce Motion, native controls), M12 (decisions, including the sound brand), the logo rules (M8 › Brand), DL-38 (Light and Regular only).
- The Nusuk sound brand inventory, v1 and v2 (no melodic instruments; M12 full sonic mnemonic for logo animation, video intros and brand-film opens, 1.2–1.8 s, broadcast variant with a 0.5 s lead-in; E6 and E7 social stings; E9 vocal or textural brand-film beds; silence-first rules).
- The writing guide (MSA, Western digits, no «تم»), `nusuk-content-writer`, `nusuk-voice-rules`.
- Golf Carts v2 handoff (service name, scope, design questions) for the sample film.

## Software and fonts

- IBM Plex Sans Arabic, Light and Regular (SIL Open Font License 1.1, `engine/fonts/OFL.txt`), from the IBM/plex repository.
- The engine, presets and renderer are original to this skill. The renderer uses Playwright (Apache 2.0) and ffmpeg, installed separately.
