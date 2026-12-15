# Cartoon channel — lead character: DOUGIE (chosen by Charity, 3 Dec 2026)
- Look: lumpy potato head, jug ears, three messy tufts + a stray hair, big round nose (goes red when hurt), two buck teeth,
  pale-blue T-shirt too short for his pot belly (belly strip + button), grey shorts, skinny legs, big floppy feet, mitten hands.
- Personality: chaotic, sweaty, always losing to small everyday things; insists he's fine ("...still calm").
- Supporting cast: Gary (deadpan, NO mug), Kev (overconfident, glasses, bowtie).
- Style: hand-drawn ink on grey-green paper, line boil, no spoken words (babble + bubbles), sound effects carry the jokes.
- Rig: mozzie/helpers.js (head(), stick(), mitt(), tube()); casting short = mozzie/audition.html.
- Quality notes from Charity (3 Dec): every action must read physically — a slap shows the hand ON the face, a sip shows the
  mug tipped at the lips with the hand round it, a falling object must have a visible source and path.
- Humour: dark-ish but ad-friendly (petty bad luck, deadpan), no gore, no self-harm, no punching down.

## Style (3 Dec, from Charity's reference)
- Bold brush outlines (helpers2.js `sk` swells/tapers), warm beige skin with two-tone cel shading, warm cream rooms.
- Animate on twos (12 drawings/s) with line boil; hard cuts between wide shots and big close-ups (no slow zooms);
  squash & stretch on every reaction; erratic insects with ghost frames.
- Render in 4K vertical (2160x3840, canvas drawn at 2x).

## Titles + captions (Charity, 3 Dec)
- Every title and on-screen caption is a funny COMMENT + an emoji, never one or two words.
  e.g. "bro trained 3 hours for a mosquito 😭". Emoji render on canvas via the Noto Color Emoji font (apt fonts-noto-color-emoji).

## Episode slate
1 3 Hours Later (mosquito) — first Short · 2 The Pepper (friends' hot-pepper dare; ad-safe stand-in for the drug idea; no bestiality jokes, ever)
3 99% Wi-Fi · 4 Flat-Pack wardrobe · 5 PUSH door · 6 Gym Day 1 · 7 Microwave egg · 8 Home haircut · 9 Zoo selfie · 10 The Interview

## Long-form
- Weekly Sunday compilation from 20 Dec 2026: 16:9, 8-12 min, episodes centred on the paper background, title cards between, a NEW intro + outro gag; built on Saturday runs, scheduled Sunday 19:00 (that Sunday's Short moves to 16:00). Approved by Charity 4 Dec.

## Episode log
- ep1 3 Hours Later (mosquito) — 4 Dec 19:00, 1,125 views by 4 Dec in Metricool.
- ep2 The Pepper (`ep02_pepper.html`, `audio_pepper.py`) — 8 Dec 19:00, "bro pushed the milk away himself 😭🌶️" (Metricool 458548693). Solo kitchen version (friends' dare cast not rigged yet): slides the milk away, one chilli, thumbs-up, red face + ear steam, stretch-arm grab, gulp, milk moustache, fire burp, singed + sooty, smoke alarm, shaky thumbs-up. Three reviewer passes.
- ep3 99% Wi-Fi (`ep03_wifi.html`, `audio_wifi.py`) — 9 Dec 19:00, "bro became the wi-fi antenna 😭📶": stuck at 99%, shakes the phone, finds THE pose (phone at the ceiling, one leg up) → 100%, cheers, connection lost → 0%, snaps back into the pose; 3 hours later: night, cobweb, spider, still 99%. One reviewer pass (arm out-then-up, real web, night tint).
- ep4 Flat-Pack (`ep04_wardrobe.html`, `audio_wardrobe.py`) — 10 Dec 19:00, "bro threw the instructions away and the wardrobe fought back 😭🪛" (Metricool 460583539): box pictogram = two people lifting + a crossed-out single person; booklet flung over his shoulder lands flat behind him; scalloped build cloud (flying door, hex key, screws, speed lines); wonky wardrobe + thumbs-up; leftover heap; face drops (thumb wilts); sweeps it under the rug whistling (new `pucker` mouth in helpers2); creak, lean, falls sideways onto him (he squashes only as its edge reaches him); feet out of the far end, one arm from under the front edge → shaky thumbs-up. One reviewer pass (fixed: arm+feet anatomy, squash timing, cloud, pile, booklet landing, dust puffs, knobs, rug lump, shelf crop).
- ep5 PUSH (`ep05_push.html`, `audio_push.py`) — 11 Dec 19:00, "bro lost a fight to a door that said PUSH 😭🚪": café door with a PUSH sign + a pull bar; he pulls (rattles), foot on the frame, red-faced; CU sign; "!"; backs up, charges — the door swings open freely, he flies through, CRASH (cake stand), legs kicking in the doorway, door closer shuts it; inside, cake slice on his head, he PUSHES the door that says PULL. One reviewer pass (fixed: he passed behind the open leaf, open leaf lost its glass/sign/handle, debris flew out to the street, floating cake stand, no realisation beat, hand beside the bar, menu/OPEN cut, lamp-pole "lollipop" through the glass, cream drips read as eyes, strained squint lids went red).
- ep6 Gym Day 1 (`ep06_gym.html`, `audio_gym.py`) — 12 Dec 19:00, "bro set the treadmill to 20 on day 1 😭🏃": new `band` sweatband in helpers2 `head()` (`f.band` colour, `bandFlap`); jabs "+" (CU: number climbs to 20 MAX), belt kicks in, high-knee run cycle with body bob, drifts back, shot off the end into the exercise-ball rack (scalloped crash cloud with a foot/mitt/sweatband flying, BOING), balls bounce (tiny deterministic sim `ballSim`), CU display "0.3 kcal burned", crossed-eyes thumbs-up, the last ball on the top shelf rolls off → BONK, dizzy stars. One reviewer pass (fixed: BONK before contact, dough-ball dust, static straddle run + ghost ring, floating handrail, fist hiding the button, red-band face, rear balls clipping under the deck, smug thumbs-up face, poster blob).
- ep7 Microwave Egg (`ep07_egg.html`, `audio_egg.py`) — 13 Dec 19:00, "bro microwaved an egg to save 8 minutes 😭🥚": smug with the egg, into the bowl, CU dial cranked (timer 2:00), peers in from beside the microwave as it hums and the egg trembles, DING, nothing — smug CU holding the egg up, it trembles, POP (burst at the hand + splash to his face), egg goo + round yolk on his face, CU carton "DO NOT MICROWAVE eggs in shell · boil 10 min", "!" toward it, shaky thumbs-up, drip, thumb wilts. Two reviewer passes (fixed: light-bulb egg, timer maths, POP badge, beak yolk, blocking the window, dial read as at MAX, detached "!", carton cut off, clock behind caption).
- ep8 Home Haircut (`ep08_haircut.html`, `audio_haircut.py`) — 14 Dec 19:00, "bro cut his own hair to save $20 😭💇": the camera is his bathroom mirror; shaggy mop (`mop(lane)` head-local, `noHair`), clippers held blade-up with fingers over the body (`clippers()` + `grip()`), BZZZZ lane up the middle, "!" above the lane, "even it out" fight cloud with clippers + hair wisps flying, bald + one stray hair + "ting", trims the last hair (it floats down), the barber across the street (window behind him) switches on: "HAIRCUTS $20 → FREE TODAY!", "!" — clippers CLONK to the floor, shaky thumbs-up, thumb wilts. Self-review pass (fixed: clippers hanging below the hand, shelf behind the caption, "!" cut at the frame edge, stray hair back after the trim, cut hair read as leaves/seeds → wisps of strands, saw-tooth heaps).
- ep8 actually went out 15 Dec 19:00 (the 14 Dec slot was missed).
- ep9 The Gift Wrap (`ep09_wrap.html`, `audio_wrap.py`) — 16 Dec 19:00, "bro wrapped his own phone inside the gift 😭🎁" (Christmas, replaces Zoo selfie for now): tosses his phone into the open box without looking (plop, screen lights on the red jumper), lid thup, wrap cloud (SCRUNCH/SKRRT, tape + star-paper scraps), proud with a lumpy taped present + tape on his head, the present buzzes twice, "!", RRRIIIP cloud, "1 missed call · Mum", grabs the roll to re-wrap: the last sheet falls off, empty tube, "!", tok, shaky thumbs-up, wilt. One reviewer pass (fixed: boiling bauble/scrap positions, pattern mismatch, pentagon scraps, spoiled empty-roll reveal, CU cutting the tube, bzzz/thup placement, phone CU over the caption, stray motion line, tree pot under the table, flat present).
- Next: ep10 Zoo selfie or The Interview (or another December disaster: fairy lights test, ice on the doorstep).
