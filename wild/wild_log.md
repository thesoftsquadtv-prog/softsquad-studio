# Into the Wild Hours — video log

## 001 — 30 Nov 2026 (TEST, not posted; sent to Charity for look approval)
- Title (proposed): How a Fox Hunts Mice Under the Snow ❄️🦊
- Animal: red fox (Vulpes vulpes) — winter mousing
- Proposed description: A red fox can hear a mouse moving under the snow — then it leaps. 🦊❄️ Would you rather have its hearing, or its jump? Subscribe for a quiet hour in the wild 🌿 | Footage: josepht_007, VideoAnimals, mds524680, City_at_Night, MustaKor (Pixabay). Facts: NPS; National Geographic; Červený et al. 2011, Biology Letters. #wildlife #nature #fox #animals #shorts
- Length 60 s, 1080×1920, narrator Gemini TTS Algieba (gemini-2.5-pro-preview-tts), music wild/music.py "winter" seed 7.
- Facts + sources (each checked against 2):
  - Foxes hear rodents under deep snow → NPS "Species Spotlight: Red Fox" (nps.gov/articles/species-spotlight-red-fox.htm: "under even several feet of snow"); National Geographic (Ed Yong, "Foxes use the Earth's magnetic field as a targeting system", 2011); Smithsonian video "Red Fox Hilariously Pounces Headfirst Into Snow".
  - Mousing = high leap and dive down onto prey, in grass and snow → NPS; Červený et al. 2011 (Biology Letters 7:355–357, doi:10.1098/rsbl.2010.1145) — hunting in high vegetation and snow.
  - Czech study, ~600 jumps (592 jumps, 84 foxes) → National Geographic 2011; phys.org 14 Jan 2011.
  - North-east-aimed jumps far more successful (≈73 % vs 18 % in other directions) → Discover / National Geographic; phys.org (72.5 %). Narrated only as "far more often".
  - Magnetic sense is a hypothesis, unproven → National Geographic (no magnetic sensor shown in foxes); Mental Floss / NPR Krulwich 2014.
- Clips (in order): px311170 (stalking in snow, hook), px287503 (curled, ears up), px212540 (face close-up), px311170, px70862 (real mousing pounce, summer grass, 0.88× slow-mo), px311170, px209818 (sitting in snow), px273307 (walking), px287503 (sits up, 0.8×). Licences: all Pixabay Content License — see footage_log.md.
- Review: separate reviewer agent on 11 stills → fixed: opener was a sleeping fox (didn't match "can hear it") and the same clip was used twice; low-res field clip dropped; end card question now on a dark scrim from 57.3 s; stronger caption outline on snow. Known gap: no real footage of a dive INTO snow (the line "and in winter, right through the snow" plays over a fox stalking in snow); swap in a real snow-dive clip when Commons downloads work.
- Audio: Gemini listen check 9.5/10, −13.9 LUFS. Commons downloads of real snow-pounce clips (J Tee "Red fox catches a mouse", Lubo Ondrasko "looking for a mouse") were blocked by Wikimedia rate limits (HTTP 429) from this cloud IP.
- Cost: Gemini TTS 3 voice samples $0.013 + 2 full takes $0.068 + Gemini listening checks ~$0.003 ≈ **$0.09** (well under the $2/day cap).
- Metricool id: — (test run, not scheduled)

## 002 — 30 Nov 2026 (TEST #2, not posted; sent to Charity) — "The Sound Beneath the Snow"
- Why: Charity rejected test #1 (no documentary vibe, wrong voice, no suspense/story, no mouse). Rebuilt as a hunter-AND-prey story per WILD.md "Storytelling like a wildlife film".
- Proposed title: The Fox Heard It Through the Snow ❄️🦊 · Animal: red fox (Vulpes vulpes) + voles (eastern meadow vole, bank vole).
- Story: hook (vole on the snow, "Winter has buried the meadow. But it is not empty.") → prey: vole in its world, "it thinks… safe" → hunter: fox stalking, close-up, "it can hear it… right through the snow" → tension: fox frozen listening (real), cut to the unaware vole, back → "Then—" + ~3 s of near-silence → the REAL snow pounce (J Tee, Commons) in 0.55× interpolated slow motion, the fox lifts the rodent → "One leap… and the winter gives up a meal" → wow fact (north-east jumps) → "No one knows quite why" → closing "a whole winter can turn… on a single sound" → end card question.
- Length 74.6 s, 1080×1920. Narrator Gemini TTS **Algenib** (gemini-2.5-pro-preview-tts, British RP pinned in the style prompt), lines placed with `vo_segments`. Score `score.py` (D minor strings + heartbeat pulse → drop at 38.1 s → swell at the leap → warm resolve), sfx `sfx.py` (wind, muffled under-snow scurry, paw crunch, sniff, hush, whoosh, snow whumpf, shake).
- Facts + sources (2 each): voles/mice live in tunnels under the snow (subnivean zone) all winter → MSU Extension "The Subnivean Zone, life under the snow"; Illinois DNR "Subnivean zone"; Mass Audubon. Foxes hear small mammals moving under snow → NPS "Species Spotlight: Red Fox"; MSU Extension; Mass Audubon. North-east jumps far more successful (≈73 % vs ≈18 %), 592 jumps by 84 foxes, cause unknown (magnetic hypothesis) → Červený et al. 2011, Biology Letters 7:355–357; National Geographic (Ed Yong 2011).
- Clips + licences: see footage_log.md "002" (3 Commons CC BY / CC BY-SA, 4 Pixabay).
- Cost (Google API): voice shoot-out 5 × ~$0.007 = $0.034; narration takes a/b/c1/c2 + accent-fixed b2/c12 ≈ $0.047 (+ one full take that timed out and one dropped connection — billing unknown, ≤ $0.03); Gemini listening checks ≈ $0.01 → **≈ $0.10–0.12**.
- Metricool id: — (test, not scheduled per Charity's instruction).
- Review (fresh reviewer agent on 17 stills + script, and Gemini listening passes) → fixed: vole drifting out of the 9:16 crop (now auto-tracked: dark-pixel centroid → `cxk` keys), bank-vole in-point (face, not legs + birdseed), crushed-black vole lifted with curves, narrator accent drift between takes (British RP now pinned in `tts.py`), mechanical "ticking" scurry → muffled under-snow scratching, trailer-style boom → snow whumpf + crust crunch, cyan cast + blocking on the strike clip (colorbalance + hqdn3d), repeated fox portrait replaced by the same fox listening on the snow edge, orange-graded closing shot replaced by the hunting fox trotting away, cold open on the head-first dive, 0.4× punch-in on the fox lifting the vole, end-card CTA shortened to clear the Shorts buttons. Final: 75.2 s, −15 LUFS, 66 MB.
- Known limits: no real footage exists of a vole *inside* its snow tunnels, so the "tunnels beneath the snow" line plays over a vole on the snow surface; the strike clip is 1080p and soft when cropped to 9:16.

## 1 Dec 2026 — pilot footage research (no video made, nothing scheduled)
- Charity's $0 pilot plan: researched free footage only. Verdict: the J Tee fox snow-pounce has ≈ 62 s usable + ≈ 70 s of Pixabay winter fox → **fox = Short**, not an episode. Recommended pilot episode: **common cranes' evening gathering** (≈ 7.5 min checked on Pixabay + ~30 min Commons to verify). Alternative: sage-grouse lek (public domain, spring). Report: wild/eps/pilot_footage_research.md.
- Open item for Charity: confirm the CC BY licence on vimeo.com/122159937 (no Commons licence review; Vimeo is blocked from the cloud).
- Cost: $0.

## 1 Dec 2026 (late) — cranes footage verification (Charity 18:28; no video made, nothing scheduled)
- Pilot "The Gathering of the Cranes" (Grus grus): 18 Pixabay + 14 Commons clips downloaded and checked by eye. Report: wild/eps/cranes_footage_verification.md.
- Anchor: **Pixabay 184160 (dlabiebrzy, 4K) 37.5→49.5 s** — one continuous shot of ~12 cranes gliding in and landing, wings raised, into a packed shallow-water roost, then settling (daylight, not sunset).
- Verified: feeding (lots, mostly Aßbrock Groß Mohrdorf CC BY-SA 3.0 DE), evening fly-overs (Pixabay sunset + Ostpeenemoor CC BY-SA 4.0 with real crane calls), roost (184160, 306445, 133094), dance (Plomp CC BY-SA 3.0 NL, 480p, spring). **Dawn departure: no footage (idea only).**
- Sustainable runtime without repeats ≈ 7.5 min (< 10-min episode floor). Open: CC BY-SA share-alike decision for Charity.
- Cost: $0. wild/cmget.sh now falls back to the 480p transcode.
