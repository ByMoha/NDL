# Flagship pack: the Nusuk app overview film (Proposed)

The worked brief, storyboard and shot list for the film that introduces the whole app at launches and events. Route a renders it in code with this skill (an animatic for sign-off, and a usable cut). Route b hands the same storyboard to a motion studio for what code should not fake: filmed inserts, crafted 3D, painted illustration. Every motion carries its catalogue ID so both routes speak the same language.

## Brief

| Field | Answer |
|---|---|
| Film | Overview film · 16:9 master (68 s) · 9:16 cut-down (30 s) · 1:1 still set from the posters |
| Who it is for | Muslims anywhere preparing for Umrah, Hajj or a visit, and the family who plan it with them |
| What they worry about | Permits and dates, finding their way and their group, getting help in the rites, and doing it right |
| How Nusuk answers | One trusted companion from the intention to the return: permits, bookings, guidance and daily worship in one app |
| The proof | Real screens doing real things: a permit issued, a cart booked, the qibla found, a question answered |
| After watching | Download Nusuk, or open it to the service they need |
| Sound | Silence and room tone until the sound brand's assets exist; then the M12 sonic mnemonic with the logo (scene 2 and the end card) and a vocal or textural brand-film bed (E9). No melodic music. Optional MSA narration with burned-in captions |
| Reviewers | DL (components and tokens), content (every word), Shariah (worship moments, sacred places), legal (any filmed person) |
| Out of scope until confirmed | Any service outside the current release scope (see the last column of the shot list) |

## The film's rules

- From the reference reel we take: grid moments that show breadth at once, device rises, pushes onto one control, blur crossfades between topics, a quiet opener and a held end card.
- We change for Nusuk: slower shots (1.5–3 s), cuts on the end of a phrase not a beat, Arabic moving by whole words from the right, no money or rank cues, nothing celebratory on worship, sacred places abstract or from the approved illustration set.
- One font (IBM Plex Sans Arabic, Light and Regular). Ink, ivory and white, with illumination gold and sacred teal as the two accents.
- Every scene shows a real feature on a real DL screen, or a mood the brief needs (dawn, the journey), never decoration.

## Storyboard and shot list (16:9 master, 68 s)

| # | s | Idea | On screen (Arabic, to review) | Route a (code) | Route b (crafted) | Motions | Out | Confirm in scope |
|---|---|---|---|---|---|---|---|---|
| 1 | 0–4 | The intention | «لكلّ من نوى الرحلة» | Dawn gradient behind an assembling eight-point pattern; words from the right | Filmed dawn over a city skyline (not the Haram), slow push | NU17, NU12, NU09 | blur | — |
| 2 | 4–7 | Introduce | «رفيقك من النية إلى العودة» | Logo fades in, line below | Same | BR02 hold | blur + scale | — |
| 3 | 7–12 | The people | (no words) | Bloom into a Nusuk illustration from the approved set | Macro inserts with consent: hands, a phone, an elder's cart ride (no faces in worship) | NU07, BR04 | fade | — |
| 4 | 12–16.5 | Permits | «تصريحك في يدك» | Device rises; the permit card; the seal and code resolve | Same, crafted light on the device | CA02, NU05, LP02 | cut | Permits and visas in the release |
| 5 | 16.5–21 | Booking | «احجز رحلتك بخطوات قليلة» | Day and slot chosen on DL DayTab and TimeSlot, push in | Same | UI02, CA03 | blur | Packages and hotels shown |
| 6 | 21–30 | Everything at once | «كل خدماتك في مكان واحد» | 3×3 grid: Rawdah, Golf Carts, prayer times, qibla, Nusuk AI, Nusuk card, crowd, group, giving; cells cut on their own clocks | Same, with crafted transitions in and out | GR02, TR02 | flood | Each of the nine services |
| 7 | 30–35 | Finding the way | «إلى بابك بأقرب طريق» | Route draws on a map, pins pop, the gate status turns open | Same | NU13, DA07, NU21 | cut | Gate status and live data |
| 8 | 35–40 | Help in the rites | «عون في الطواف والسعي» | Party size and continue; the ticket rises | Same | UI02, UI03, NU06 | blur | Golf Carts v2 |
| 9 | 40–46 | Step by step | «خطوة بخطوة» | The journey rail lights Miqat → Tahallul; the tawaf ring fills counter-clockwise; the sa'ee path | Same; Shariah review of the guidance | NU16, NU01, NU02 | blur | Umrah journey guide |
| 10 | 46–51 | The Rawdah | «موعدك في الروضة الشريفة» | Day and slot, then the permit seal | Same | UI02, NU05 | blur | Rawdah booking |
| 11 | 51–56 | Daily worship | «صلاتك وقبلتك أينما كنت» | Prayer arc to now, qibla needle settles | Same | NU03, NU04 | blur | Islamic services |
| 12 | 56–61 | Ask | «اسأل نسك» | Prompt typed and sent, thinking, the answer streams; the swoosh ring | Same; a real answer from the service | UI08, UI17, UI10, LP08 | shrink | Nusuk AI answer captured from the service |
| 13 | 61–64.5 | Together | «معًا في كل خطوة» | Members gather to the meeting point | Same | NU14 | fade | Group feature |
| 14 | 64.5–68 | Close | «نسك» line under the logo | End card, held; M12 sonic mnemonic when produced | Same | BR02 | — | — |

## 9:16 cut-down (30 s)

Scenes 2, 6 (as 3×2 portrait: Rawdah, Golf Carts, prayer times, qibla, Nusuk AI, Nusuk card), 8, 11, 12 and 14. Titles move into the camera box; device scale 1.5–1.7.

## Route a: build order

1. Animatic: every scene with `K.demo` stand-ins and the real copy, rendered at 16:9 (`render.mjs --sheet 24`). Sign-off on story and timing before any polish.
2. Swap stand-ins for real DL screens scene by scene (`K.device`, `K.two`), starting with the proof scenes (4, 8, 10, 12).
3. Render the master and the cut-down; contact sheets through `qa.md`.

## Route b: what the studio receives

- This page, the brief, the scene files (as the timing reference) and the rendered animatic.
- The DL tokens and components, the brand files (logo, colours, type) and the approved illustration set from `nusuk-visual-system`.
- Constraints: no melodic music (sound brand: M12 mnemonic, E6/E7 stings, E9 vocal or textural beds only); nothing celebratory on worship; no faces of pilgrims in worship; consent and releases for every filmed person; sacred places only as the approved illustrations or wide, respectful establishing shots cleared by review; the logo never animated in parts.
- Deliverables: ProRes 4444 master, H.264 for web, 9:16 cut-down, posters, captions file, and the project files.
