# Into the Wild Hours — channel playbook

Charity, 30 Nov 2026: Crumb Club (food comedy) is doing poorly (only the first Short took off) → the channel becomes a **nature & wildlife documentary channel** called **Into the Wild Hours**. Same YouTube channel (UC_H2r0rLOvUhpxDi2N0CztQ, renamed by Charity) and Metricool brand **8212990**.

## What it is
Calm, beautiful, story-led wildlife documentaries made from **real footage** with our own script, narration, music and edit. The promise: "slow down and watch the wild" — people binge it, watch it to relax, and fall asleep to the long episodes.

## Formats
- **Daily Short (45–60 s, 9:16), posts 19:00 Lagos.** One animal, one wow fact or one tiny story, hook in the first second. e.g. "this owl can turn its head 270°", "a fox hears a mouse under 1 m of snow", "how a hummingbird survives a freezing night".
- **Weekly episode (8–15 min, 16:9), posts Sunday 19:00 Lagos.** One habitat or one animal's year ("winter in the boreal forest", "the otters of the kelp forest"). Chapters, calm narration, ambient music. These build watch hours (the 4,000-hour monetisation route).
- Every long episode feeds 3–5 Shorts that point back to it.

## Footage (real only — never AI-generated animals)
1. **Pixabay videos API** (`PIXABAY_KEY` env var; `https://pixabay.com/api/videos/?key=…&q=fox&per_page=50`; download the `large`/`medium` file from cdn.pixabay.com). Pixabay Content License: free for commercial use, no attribution required (credit Pixabay anyway in the description). Don't use clips with visible logos/watermarks or identifiable people.
2. **Wikimedia Commons** (no key): only files that are **public domain, CC0 or CC BY / CC BY-SA**; record author + licence + link for every clip and put the credits in the description. Never NC/ND licences.
3. Never download from YouTube, TikTok or other channels. Never AI-generate or "fill in" animals or behaviour.
- Keep a `wild/footage_log.md` (clip id, source, licence, credit) so every video's credits are traceable.

## Honesty rules (a nature audience notices)
- **Facts must be true**: check every fact against 2 reputable sources (national wildlife agencies, museums, universities, National Geographic, BBC Earth, Audubon, WWF, peer-reviewed). No invented numbers or behaviour.
- **Footage must match the words**: don't say "this fox" across clips of different foxes; tell stories as "a red fox…", "foxes…". If footage of the exact behaviour doesn't exist, narrate around it — never fake it.
- Species shown must be the species named (check the clip's tags/description and look at it).

## Originality (YouTube reused-content policy)
Each video must be clearly our own work: an original script, our narration, our music, real editing (sequencing into a story, pacing, titles, chapters, maps/graphics). Never just string stock clips together under music. Every video different.

## Production
- **Script first**: hook (first line = the wow), 3–5 beats, a feeling at the end, and a question for the comments.
- **Narration**: Gemini TTS through the Gemini API (GEMINI_API_KEY). **Chosen voice (30 Nov 2026): `Algieba` on `gemini-2.5-pro-preview-tts`** with the style prompt in `tts.py` (hushed, warm, unhurried). Tried Algieba / Charon / Gacrux on the same line and had a Gemini model listen and rate them: Algieba best documentary feel (hushed, intimate, no artefacts); Charon close second (deeper, more broadcast — the backup voice); Gacrux too whispery/ASMR. The voice reads slowly (~1.7 words/s): `tighten.py vo.wav out.wav 0.5 1.07` caps pauses at 0.5 s and speeds up 7 % → ~110 words ≈ 57 s. One full take ≈ $0.035.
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
