# Into the Wild Hours — channel playbook

Charity, 30 Nov 2026: Crumb Club (food comedy) is doing poorly (only the first Short took off) → the channel becomes a **nature & wildlife documentary channel** called **Into the Wild Hours**. Same YouTube channel (UC_H2r0rLOvUhpxDi2N0CztQ, renamed by Charity) and Metricool brand **8212990**.

## Pilot plan (Charity, 1 Dec 2026) — read first
- **Launch footage budget: $0.** No purchases. "The Bear That Waits" (wild/eps/S01E01_*) is **on hold** as a future premium episode.
- **Footage first:** verify what free footage exists (Pixabay, Wikimedia Commons), pick the story it supports, THEN Charity writes the screenplay. We don't write narration before the sequence is chosen.
- Pilot lead: the Commons red-fox snow-pounce (J Tee). Research in wild/eps/pilot_footage_research.md.

## What it is
Calm, beautiful, story-led wildlife documentaries made from **real footage** with our own script, narration, music and edit. The promise: "slow down and watch the wild" — people binge it, watch it to relax, and fall asleep to the long episodes.

## Formats (Charity, 30 Nov: "it's a docuseries, it should be longer than shorts")
- **The docuseries is the main product: long episodes, 10–20 min, 16:9, three a week — Mon, Wed and Fri at 19:00 Lagos.** Each episode is one animal or one habitat told as a story with chapters ("The Red Fox: Surviving Winter", "Owls of the Night Forest", "Life Under the Ice"). Group them into seasons/series (e.g. Season 1: *Winter in the Wild*) so people binge in order and Charity can make playlists.
- **Shorts (45–60 s, 9:16) are trailers, not separate content.** Every day at 19:00 Lagos on the days without an episode (and as extra discovery on episode days if it's strong): the single most gripping moment from an episode (the fox's snow dive, the owl's silent flight), with one wow fact, ending on "full episode on the channel". Use YouTube's "related video" link to the episode. Each episode yields 3–5 Shorts.
- Plan a week at a time: Monday's run picks the 3 episode subjects for the week (season theme, calendar, what performed) and checks Pixabay/Commons has enough footage for each (≥ 25–40 distinct clips for a 12-minute episode; if not, pick another subject).

## Storytelling like a wildlife film (Charity, 30 Nov — the first test "didn't give documentary vibe")
Charity wants the feel of the big wildlife broadcasters' films: suspense, a storyline, the voice telling it as it unfolds. The first test failed because the voice didn't fit, there was no suspense or story, and we only showed the fox — never the mouse. Every Short and episode must now be built like this:
- **Two sides of the story.** A hunt needs the hunter AND the hunted: show the fox, then cut to the mouse/vole going about its life (under the snow, nibbling, unaware), then back to the fox. Intercut them to build tension. Every story has stakes: who wants what, what's in the way, what happens.
- **Structure (even a 50 s Short):** 1) hook — an arresting image + one line ("Beneath this snow, something is moving."), 2) set the scene and the stakes, 3) build tension — slow, patient shots, the predator listening, tiny movements, the prey unaware, 4) **the moment** — silence, then the strike/payoff, 5) the resolution and a closing line that lands a feeling or a wow fact.
- **Let the pictures breathe.** The narrator does NOT talk over everything: short lines, then pauses of 2–5 s where we just watch and listen (wind, crunching snow, breath). Silence right before the payoff. Long episodes can have 10–20 s stretches with no narration.
- **The voice:** deep, warm, unhurried, slightly hushed, with gravitas — an experienced natural-history narrator, never a cheerful explainer or an audiobook reader. Use Gemini TTS with a style instruction (e.g. "Narrate like a seasoned wildlife documentary presenter: slow, low, hushed and suspenseful, with weight on key words and natural pauses") and test several voices; pick the deepest, most cinematic one, and keep it for every video. Write narration in short, rhythmic sentences ("She waits. She listens. Then—").
- **Score and sound:** cinematic, not lofi — low strings/pads and a soft pulse that build under the tension, drop to near-silence before the strike, then swell on the payoff. Natural sound effects on every action (snow crunch, the dive, wind, rustle, wingbeats), layered from the clips and our own synthesis.
- **Picture:** slow push-ins and gentle reframing, close-ups of eyes/ears/paws, slow-motion for the key moment (if the clip allows), consistent colour grade, letterbox-free full frame. No captions in long episodes except a title card and chapter titles; Shorts get minimal captions (key line only), not subtitles of everything.
- **Footage hunt:** before writing, collect clips for EVERY beat (hunter, prey, habitat, the moment, the aftermath). If a key beat (e.g. the prey) has no real footage, choose another story — don't tell a hunt without the hunted.
- **Editing different clips into one sequence is fine** (that's how wildlife films are cut), as long as everything shown is real behaviour of that species and the narration doesn't claim false specifics (no invented names, counts or outcomes for "this exact" animal).
- **Self-check before sending:** "Would this sit next to a big broadcaster's wildlife clip without feeling cheap? Is there suspense? Did I show both sides? Does the voice give chills?"

## Footage (real only — never AI-generated animals)
1. **Pixabay videos API** (`PIXABAY_KEY` env var; `https://pixabay.com/api/videos/?key=…&q=fox&per_page=50`; download the `large`/`medium` file from cdn.pixabay.com). Pixabay Content License: free for commercial use, no attribution required (credit Pixabay anyway in the description). Don't use clips with visible logos/watermarks or identifiable people.
2. **Wikimedia Commons** (no key): only files that are **public domain, CC0 or CC BY / CC BY-SA**; record author + licence + link for every clip and put the credits in the description. Never NC/ND licences.
3. Never download from YouTube, TikTok or other channels. Never AI-generate or "fill in" animals or behaviour.
- Keep a `wild/footage_log.md` (clip id, source, licence, credit) so every video's credits are traceable.

## Honesty rules (a nature audience notices)
- **Facts must be true**: check every fact against 2 reputable sources (national wildlife agencies, museums, universities, National Geographic, BBC Earth, Audubon, WWF, peer-reviewed). No invented numbers or behaviour.
- **Footage must match the words**: everything shown is real behaviour of the named species; don't attach invented specifics to one individual. If footage of a key behaviour doesn't exist, pick another story — never fake it.
- Species shown must be the species named (check the clip's tags/description and look at it).

## Originality (YouTube reused-content policy)
Each video must be clearly our own work: an original script, our narration, our music, real editing (sequencing into a story, pacing, titles, chapters, maps/graphics). Never just string stock clips together under music. Every video different.

## Production
- **Script first**: hook (first line = the wow), 3–5 beats, a feeling at the end, and a question for the comments.
- **Narration**: Gemini TTS through the Gemini API (GEMINI_API_KEY). **Chosen voice (30 Nov 2026, test #2): `Algenib` on `gemini-2.5-pro-preview-tts`** with the documentary style prompt in `tts.py`. Shoot-out on the same suspense lines: Algenib median pitch 86 Hz, Gemini listener 9.5/10 ("very deep, rich, authoritative, predator-prey tension") · Charon 91 Hz 6.5/10 (rushed, audiobook) · Algieba 100 Hz 8.5/10 (refined but lighter — test #1's voice, which Charity said didn't fit) · Iapetus 105 Hz 4.5/10 (flat) · Orus 126 Hz 5.5/10 (choppy). Keep Algenib for every video; Algieba is the backup. Generate each narration line as its own short take (or one take, then cut it into lines) and PLACE the lines on the timeline with `vo_segments`, so the pictures get real pauses between them. ~$0.007 per 12 s.
- **Music**: our own synthesised score (reuse lofi/ music tools: soft piano/strings/pads), ducked under the voice; natural ambience from the clips kept where good.
- **Edit**: ffmpeg; Shorts 1080×1920 (crop/pan the best part of each clip, slow push-ins), long-form 1920×1080; gentle colour match between clips; burnt-in captions for Shorts (clean sans-serif, phone-safe margins); title card with the channel name.
- **Review**: the "what's out of place?" pass from CLAUDE.md + a fact check + "does every clip match what's being said?" + "is the first second gripping?".

## Publishing
- Metricool blogId 8212990, YouTube only (until TikTok is connected), Shorts `type: short`, long episodes `type: video`, category PETS_ANIMALS (fallback EDUCATION), madeForKids false, `isAiGeneratedContent: false` (real footage; the narrator voice is synthetic but depicts no real person — if YouTube flags it, set true), credits in the description.
- Titles: curiosity + clarity, ≤ 60 chars, e.g. "This Owl Can Turn Its Head 270° 🦉", "How Foxes Hunt Under the Snow ❄️", "Winter in the Boreal Forest | Into the Wild Hours". Description: 2–3 lines of story, a question, "Subscribe for a quiet hour in the wild 🌿", credits, 3–5 hashtags (#wildlife #nature #animals #documentary #shorts).
- Log every post in `wild/wild_log.md` (date, title, animal, sources checked, clips + licences, Metricool id).

## Pipeline (wild/)
- `footage.py px|cm "<query>"` list Pixabay / Commons videos (drops AI-tagged and NC/ND); `footage.py get px <id> <dir>` / `get cm "File:…" <dir>` downloads + writes the clip's credit JSON. Pixabay works fine. **Wikimedia Commons file downloads (upload.wikimedia.org) return HTTP 429 from the cloud IP after a few requests** — the API search works; download Commons clips one at a time, early in the run, and fall back to Pixabay.
- **Pixabay has AI-generated "wildlife" clips that are NOT tagged as AI** (e.g. Solarselle77, MrTatheer snow-fox clips): always look at a contact sheet (`ffmpeg … tile=6x2`) and reject anything too perfect (pristine snow, odd paws, giant prints, CGI fur). Log rejects in footage_log.md.
- `tts.py script.txt vo.wav [voice] [model]` → narration (+ cost estimate); `tighten.py` → pacing; `listen.py "<question>" a.wav …` → a Gemini model listens (transcript with timestamps for caption sync, voice/music checks; ~$0.001).
- `music.py out.wav 60 [seed] [winter|warm]` → our own score (pad + felt piano + drone + wind).
- `edit.py eps/<n>/edl.json out.mp4 --stills t1,t2,…` → shots (9:16 crop window per clip with cx/cy/w, slow push, optional slow-motion `speed`), dissolves, ASS captions (Inter SemiBold, phone-safe: bottom margin 560 px, right 170 px), title (Fraunces, first 3 s), dimmed end card with the comment question, VO + ducked music, loudnorm −14 LUFS. ~10 min for 60 s.
- Each video's EDL + script live in `wild/eps/<nnn>_<slug>/`.
- Branding: `brand/wild/` (profile.html, banner.html → `node shot_wild.js` → wild-profile.png 800×800, wild-banner.png 2560×1440). Fonts: Fraunces (OFL) in wild/fonts.

## Old Crumb Club material
food/CRUMB_CLUB.md and food/crumb_log.md are kept for reference only; the daily food videos stopped on 30 Nov 2026.
