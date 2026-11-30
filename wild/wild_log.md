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
