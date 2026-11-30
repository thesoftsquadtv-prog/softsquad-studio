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
- **Narration**: Gemini TTS through the Gemini API (GEMINI_API_KEY), a calm, warm documentary voice; same voice every video (record which voice/settings in this file once chosen).
- **Music**: our own synthesised score (reuse lofi/ music tools: soft piano/strings/pads), ducked under the voice; natural ambience from the clips kept where good.
- **Edit**: ffmpeg; Shorts 1080×1920 (crop/pan the best part of each clip, slow push-ins), long-form 1920×1080; gentle colour match between clips; burnt-in captions for Shorts (clean sans-serif, phone-safe margins); title card with the channel name.
- **Review**: the "what's out of place?" pass from CLAUDE.md + a fact check + "does every clip match what's being said?" + "is the first second gripping?".

## Publishing
- Metricool blogId 8212990, YouTube only (until TikTok is connected), Shorts `type: short`, long episodes `type: video`, category PETS_ANIMALS (fallback EDUCATION), madeForKids false, `isAiGeneratedContent: false` (real footage; the narrator voice is synthetic but depicts no real person — if YouTube flags it, set true), credits in the description.
- Titles: curiosity + clarity, ≤ 60 chars, e.g. "This Owl Can Turn Its Head 270° 🦉", "How Foxes Hunt Under the Snow ❄️", "Winter in the Boreal Forest | Into the Wild Hours". Description: 2–3 lines of story, a question, "Subscribe for a quiet hour in the wild 🌿", credits, 3–5 hashtags (#wildlife #nature #animals #documentary #shorts).
- Log every post in `wild/wild_log.md` (date, title, animal, sources checked, clips + licences, Metricool id).

## Old Crumb Club material
food/CRUMB_CLUB.md and food/crumb_log.md are kept for reference only; the daily food videos stopped on 30 Nov 2026.
