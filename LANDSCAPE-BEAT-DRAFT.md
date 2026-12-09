# LANDSCAPE BEAT — DRAFT for vetting (2026-12-08)

**Decision:** Alex, "1" — add one landscape beat to the student session script, drafted for vetting before anything touches the deck.
**Status:** DRAFT — not in BOARD-SCRIPT, not in the deck, not in the chatbot prompt. Nothing here is live until you rule.
**Spine kept:** the four programmes remain the talk. This beat is the frame they sit in.

---

## Placement

Insert between **TRANSITION** (0:35) and **FOUR PROGRAMMES / ATTRACT** (0:45).
Flow becomes: opening → thesis line → **the field** → "four programmes, one ambition" (your answer lands harder after the gap is named) → patients → …

Proposed screen id: `field`, registered in `MAIN_ORDER` between `transition` and `attract`.
Alternative if you'd rather hook with the patients first: place it after `cases`. My call is after `transition` — for a student room, context before case is the teaching order.

---

## The beat — FULL version (~200 words ≈ 1:25 at 140 wpm)

**FIELD · (new screen)**

> Before I show you our four programmes, a word on the field they live in.
>
> AI in radiology is no longer a research story. The FDA has authorised over sixteen hundred AI-enabled medical devices — and radiology is the largest single specialty among them: a 2025 systematic review in JAMA Network Open found 723 of 950 authorised AI/ML devices were radiology devices. What is deployed at scale: triage of stroke, brain haemorrhage, pulmonary embolism, fractures. Reconstruction and denoising. Worklist prioritisation.
>
> But here is the gap this room should know. Most of these devices prove diagnostic accuracy on curated datasets. Far fewer prove improved patient outcomes in deployment. Generalisation, drift, workflow integration — that is where the field is stuck.
>
> And what is coming: foundation models — ones that read images and reports together, draft and summarise reports, support tumour boards. The regulatory path for generative AI is still being written.
>
> So when you evaluate any AI tool — including ours — ask one question: what has it been proven to change? That question is why this department built the four programmes you are about to see.

CUE *(one press to the ATTRACT screen on the last line; let "Four programmes, one ambition" land as the answer to the question you just posed.)*

---

## The beat — SHORT version (~75 words ≈ 0:32)

> AI in radiology is no longer a research story: the FDA has authorised over sixteen hundred AI-enabled devices, and radiology is the largest specialty among them. But most prove accuracy on curated datasets — far fewer prove better outcomes in deployment. That gap is the question to ask of any tool, including ours. Which brings me to what this department has proven and deployed.

---

## Timing impact

| | spoken words | speech | ≈ with demo pauses |
|---|---|---|---|
| Current script | 803 | 5:44 | ≈6:50 |
| + FULL beat | 1,003 | ≈7:10 | ≈8:15 |
| + SHORT beat | 878 | ≈6:17 | ≈7:25 |

Slot length still unknown — both versions fit a 30-minute session with Q&A; if the slot is under ~20 minutes, use SHORT and cut the generative-AI sentence first.

---

## Slide support (one new scene, proposed)

**FIELD screen** — sparse, three stacked lines + source foot, per deck rules:

1. `1,600+ FDA-authorised AI devices · radiology = 76%` *(foot: FDA device list, Sept 2026; JAMA Netw Open systematic review, 2025)*
2. `Deployed at scale: stroke · ICH · PE · fracture triage · reconstruction · worklists`
3. `The gap: accuracy proven — outcomes not yet` + small: `next: foundation models · generative AI (regulation in progress)`

No new imagery needed; the transition line's gradient stays the bookend style. Build = markup + `MAIN_ORDER` registration + browser walk (keys, pips, hold-state) once you approve.

---

## Claims → sources (vetting table)

| Claim in draft | Source | Status |
|---|---|---|
| "over sixteen hundred AI-enabled devices authorised" | fda.gov AI-enabled device list, "over 1,600 … as of September 2026" | SOURCED. Note: FDA's word is *authorised for marketing*, not "cleared" — draft uses authorised. |
| "radiology largest single specialty; 723 of 950 (76%)" | JAMA Network Open systematic review, Nov 2025 (950 AI/ML devices authorised, 723 radiology) | SOURCED. If it goes on a slide, cite the review properly. |
| Deployed categories (stroke, ICH, PE, fracture triage; reconstruction/denoising; worklists) | Tier B landscape fact 2 — synthesised from 2025–26 narrative reviews | SOURCED as a category list; no single number attached. |
| "most prove accuracy; fewer prove outcomes; drift/generalisation/workflow are the open problems" | Tier B landscape fact 5 (accuracy–outcome gap) | SOURCED; it is also your audit's argument — six caught by AI, seven by radiologist — so the beat sets up your strongest number. |
| Foundation models: images+reports together, drafting/summarising, tumour boards | Radiology / ScienceDirect foundation-model reviews, 2026 | SOURCED as "what is coming", not as deployed fact. |
| "regulatory path for generative AI still being written" | FDA discussion papers on generative-AI-enabled devices | SOURCED. |
| "ask one question: what has it been proven to change?" | Your framing — no source needed | RHETORIC; the bridge into ATTRACT. |

**Deliberately kept OUT of the spoken beat** (they stay in the chatbot's Tier B for Q&A): the ICH "up to ~90% time-to-diagnosis" figure and the vendor stroke "~66 minutes earlier treatment" figure — both review/vendor-reported, and a student room will ask for the citation mid-sentence. If you want one hard number in the beat, the JAMA 723/950 is the defensible one.

---

## OPEN CALLS (yours, 3)

1. **Placement** — after TRANSITION (my call) or after CASES?
2. **Version** — FULL (~1:25) or SHORT (~0:32)? Depends on the slot length I still don't have.
3. **The JAMA number on the slide** — "723 of 950" verbatim, or round to "roughly three-quarters"? Verbatim is more defensible; rounded reads better on a projector.

## SETTLED

- The four programmes remain the spine; the beat frames, never replaces.
- No vendor names, no PHI, nothing clinical-advisory — same banned list as the board script.
- Every number above traces to the chatbot's Tier B in `facts.json`; if you change one here, it changes there too (one source of truth).

## After your ruling

I build the `field` scene into the deck (markup + order array + key-press/pip/hold walkthrough), splice the approved version into a new script file with the beat mapped to screen ids, and re-verify the close still holds. Nothing ships to the venue machine until you've seen the rendered screens.