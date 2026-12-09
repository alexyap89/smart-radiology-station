# SMART RADIOLOGY — STUDENT SESSION SCRIPT v5 (2026-12-09)

Masters in Healthcare AI session · presenter Alex Yap · 2026-12-09
**Target run: 10–15 minutes.** ≈1204 spoken words · ≈8:36 of speech · ≈9:53–11:11 with demo pauses and holds.
Base: v4 minus the AUDIT and ROADMAP beats; DEPT ahead of FIELD; transition line now the four pillars verbatim; opening subtitle removed from the deck.

## Decision log — 2026-12-09 (late)
- Alex cut the ROADMAP beat ("Where this is going / What's next") and the AUDIT beat ("remove Audit.") — scenes, pips, order entries and beats all removed; the night log's "do not cut AUDIT" is overridden by Alex directly. Quiz primary CTA back to `pos` ("See what the CT showed"); the ghost CT button removed; bridge rewritten to hand off to the CT model.
- Alex: "field and intro - shd swap?" → DEPT now precedes FIELD: problem (capacity gap) → evidence (the field) → response (the four programmes).
- Transition line replaced with the four pillars verbatim (Alex approved): "see better · scan faster · prepare better · detect earlier" — the spine is now spoken at the transition and again, once, at ATTRACT. Opening subtitle "More out of every scan…" removed from the deck.
- The pip labelled "introduction" was the four-programmes slide all along — relabelled "the four programmes" / "programmes" after Alex read it as a stray intro stop in the header.
- Script v5: 1,204 spoken words ≈ 8:36 speech ≈ 9:53–11:11 with pauses — at the low end of the 10–15 window after the cuts; extension knobs remain the quiz interaction and the move clip.

## Decision log — 2026-12-09 (early)
- Alex: "you might want to follow up a bit after the quiz - seems a bit disjointed" → the quiz's primary CTA now goes to `audit` (was `pos`), the CT model demoted to a ghost row button, and a two-line bridge closes the quiz beat. Arrow path and button path now agree.
- Alex: "introduction to my department with modalities" → new `s-dept` scene after FIELD: six modalities, three carry the load (X-ray/CT/MRI), the 3–4-month wait line. Copy mined from the station deck's own old intro (git 921c5db in the My Drive repo) — nothing invented.
- Pip row reworked for 16 stops: opening + tools pips hidden at every width (they duplicate RESTART/APPENDIX), badges hidden ≤1920, tick-only with live label ≤1600. Verified unclipped at 1366/1512/1600/1920.

## Decision log — 2026-12-08 night
- Talk grew from 6 min to 10–15 min. v3 splits the audit out of the films beat into its own screen (`s-audit`) and adds a closing roadmap screen (`s-roadmap`) before the close.
- Opening screen now carries a live Three.js + cannon-es backdrop (fractured tibia on a pedestal; four physics pillar slabs drop in; drag to orbit; double-click shakes). It is stagecraft, not a demo: start it, let it run, do not interact unless the room asks.
- The four slabs ARE the four programmes — say so once, at ATTRACT, and never again.
- Audit numbers stay as a pair (6 and 7). Both on the slide, both spoken. This is the credibility beat; do not trim it.
- If running long: cut the DENoise paragraph under `see` (−30 s) and shorten FIELD to its first two paragraphs (−45 s). Do not cut AUDIT or the close.
- If running short: extend the quiz interaction (let two people call it) and let the `move` clip run twice.

## Beats

### 0:00 · TITLE — screen `opening`  ·  3D backdrop live


CUE: land on `opening` and say nothing for three seconds. The tibia turns on its pedestal under a slow scan sweep. The hint line fades at six seconds. If the room is warm, double-click: the bone fractures into shards and reassembles — that is the talk's whole argument in one gesture.
Good morning. I'm Alex Yap, and I run Smart Radiology in the Department of Radiology.
Everything you are about to see was built in this department — on our own scanners, with de-identified images from our own practice.
Every decision this hospital makes from an image starts on our workstations — and the queue for those images keeps getting longer. So everything that follows fits in one line — which is the next slide.

### 1:00 · TRANSITION LINE — screen `transition`


CUE: one press; let the line sit. Read it, then say the four names slowly — they are the spine of the talk: see better, scan faster, prepare better, detect earlier. Everything after this slide is one of those four.

### 1:15 · THE DEPARTMENT — screen `dept`


Before the programmes, the department itself. Radiology is where most decisions begin here. Six modalities do that work — plain X-ray, CT, MRI, ultrasound, nuclear medicine, bone densitometry — and three of them carry the load: X-ray, CT and MRI. X-ray is the front door; CT is emergency, trauma, cancer; MRI is soft tissue and first scans.

Demand grows faster than scanners, radiographers and radiologists — waits for CT and MRI can run to three or four months. Smart Radiology accelerates that same load: more imaging, and faster diagnosis, out of the capacity we already have.

CUE: one press to FIELD. The four programmes land two beats later, at ATTRACT — do not name the pillars here; the transition slide already did.

### 2:00 · THE FIELD — screen `field`


Before I show you our four programmes, a word on the field they live in.

AI in radiology is no longer a research story. The FDA has authorised over sixteen hundred AI-enabled medical devices — and radiology is the largest single specialty among them: a 2025 systematic review in JAMA Network Open found 723 of 950 authorised AI/ML devices were radiology devices. What is deployed at scale: triage of stroke, brain haemorrhage, pulmonary embolism, fractures. Reconstruction and denoising. Worklist prioritisation.

But here is the gap this room should know. Most of these devices prove diagnostic accuracy on curated datasets. Far fewer prove improved patient outcomes in deployment. Generalisation, drift, workflow integration — that is where the field is stuck.

And what is coming: foundation models — ones that read images and reports together, draft and summarise reports, support tumour boards. The regulatory path for generative AI is still being written.

So when you evaluate any AI tool — including ours — ask one question: what has it been proven to change? Change, in the only sense that matters: fewer missed fractures at three in the morning, shorter scans, fewer aborted scans, fewer repeat visits. That question is why this department built the four programmes you are about to see.

CUE: one press to ATTRACT on the last line — the four programmes land as four panels, and you say the pillar names once, here.

### 3:35 · FOUR PROGRAMMES — screen `attract`


Four programmes, one ambition. Those four panels behind me are the whole department in four pictures. RbFracture AI screens our emergency extremity films before a radiologist opens them. 3D and 4D turns a routine CT into something a surgeon can see and plan on. pRIMe prepares the patient before she ever enters the scanner. And MRI acceleration gets the same images out of a shorter scan. Detect earlier, see better, prepare better, scan faster.

### 4:15 · TWO PATIENTS — screen `cases`


Two patients, both composite characters — every image you'll see is from our own practice.

Mr Lim fell at home at three in the morning. He's in the emergency department, and he cannot bear weight on his right knee. Ms Tan is 74, has a lump in her neck that has to be imaged, has never been in a scanner, is claustrophobic, and speaks Hokkien. Between them they are the two ways imaging holds up this hospital: a film that has to be read tonight, and a scan that has to be right the first time.

### 5:00 · EMERGENCY FILMS — screen `quiz`


This is Mr Lim's film, straight off the overnight queue. Before I show you what the AI found — what are you doing at three in the morning? Sleeping. Radiologists are human too: concentration isn't at a hundred per cent, and the crew is skeletal. So the diagnosis may be less sharp, and the turnaround slower, than at midday.

CUE: let them call it, or call it yourself; answer A or B and the overlay follows. If the room is quiet, take two calls — the interaction is the lesson.

There's the fracture, and RbFracture has boxed it. Same man, lateral view: a fracture, and fluid in the joint. The AI flagged both. The radiologist still decides — the flag orders the work, it does not write the report. And watch what the flag changes in the workflow: the film jumps to the top of the list, the report is drafted with the overlay attached, and the radiologist's first minute is spent confirming or rejecting — not searching. It has been live since September 2025 — fourteen months.

One film, flagged, confirmed, decided — that is the story of one patient. Next, the machine behind it: the same film, turned into a model you can hold in your hand.

CUE: the scorecard primary button reads "See what the CT showed" — press it. The ghost row keeps the MRI programmes and the summary for a short run.

### 6:35 · CT AND THE MODEL — screen `pos`


Mr Lim went to CT within a couple of hours. It confirmed a comminuted fracture through the lateral tibial plateau, with a coronal split — and dual-energy CT showed the bruise inside the bone, which plain CT cannot. The surgeon then planned the fixation in three dimensions, on the scan already taken. One acquisition, three uses: diagnosis, planning, and the model on this screen.

CUE: drag the model once if the room is watching the screen; the orbit is silent.

### 7:15 · 3D AND 4D — screen `lab`, denoise paragraph rides `see`


From that same acquisition we build the 3D model you're seeing, and photorealistic cut-plane renders in movie form — they cut through the object, so complex anatomy and soft tissue read more clearly than on a static print. Nothing extra is scanned and nothing extra is irradiated.

We've also deployed vendor AI denoising on some of our CT machines. Left is the raw reconstruction; right is the same data denoised. That buys headroom: we hold noise at or below baseline, and the target is a fifth to a third less dose.

### 8:15 · JOINT IN MOTION — screen `move`


What that headroom pays for is this. We asked the patient to move through five seconds and captured the joint in motion, at a dose under 0.1 millisievert — about five chest X-rays, at the wrist. This is a pilot: I'm showing it because it's what the dose saving makes possible, not because it's a service yet.

### 8:50 · MS TAN — screen `two`


Now the other half of the problem. Ms Tan's concern is not the diagnosis, it's the machine. Notice what pRIMe is not: it is not a scanner upgrade. It is preparation delivered as software — and it changed a number we could measure. pRIMe puts the scanner on her phone before she arrives — the room, the breath-hold, the sound, in Hokkien, with six languages and no headset. Sixteen of sixteen patients reported a better experience at a month. A scan that isn't aborted is a scan we don't have to repeat.

CUE: turn sound on for the simulation; let it run a beat.

### 9:35 · ACCELERATION — screen `speed`


Last: the same images, in a shorter scan. Reconstruction rebuilds them from less data, so the scan ends sooner — up to half as long on spine and brain protocols, about a third shorter on our own. Quality isn't the cost: they come out sharper and less noisy, and our radiologists prefer reading them. On a twenty-minute scan, halving it takes ten minutes off a thirty-minute slot — not fifteen. That's a slot returned, for the next patient. And the capacity math compounds: every slot we return is a scan we can offer to someone still waiting.

### 10:25 · CLOSE — screen `takeaway`


Four programmes, one ambition: detect earlier, see better, prepare better, scan faster. Not innovation for its own sake — four practical ways to get more out of every scan we already take, so patients are treated better and faster.

Four programmes. One ambition. Every scan counts.
If you take one thing from this room, take the question: bring me your tool, your dataset, your pilot — and we will ask it together. Thank you.

CUE: hold the screen — do not advance. The `thanks` screen is the hold state; silence for five seconds, then take questions.

## Cross-references
- Deck: `index.html` / `app.js` / `styles.css` — `s-audit` sits between `quiz` and `pos`; `s-roadmap` between `speed` and `takeaway`; both in `MAIN_ORDER`, both pip-reachable.
- 3D opening: `assets/intro3d.js` (Three.js r187 + cannon-es, vendored in `assets/vendor/`); degrades to the static opening card with no WebGL.
- Chatbot: `~/AI-OS/projects/srs-student-chat/facts.json` (2026-12-08b) — Tier B landscape facts mirror the FIELD beat. If a number changes, change facts.json + this file + the screen together.
- Beat draft + sourcing: LANDSCAPE-BEAT-DRAFT.md.
