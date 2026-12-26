# Talking-head and interview rough-cut standard

## Priority

Semantic completeness and unique information > correct deduplication > smooth cuts > shorter duration. Preserve a passage whenever its invalidity is uncertain. Do not compress effective content merely for pace. Record each job’s actual topic and scene before interpreting recognition errors; do not inherit names or assumptions from other videos.

## Semantic pass before any deletion

1. Read the entire source transcript first. Never delete incrementally while reading it for the first time.
2. Interpret likely recognition errors in the recording’s actual scene and topic. The recording remains authoritative.
3. For suspected repetitions, false starts, or incomplete sentences, read forward through at least two complete sentences or locate the complete retake before judging.
4. Group attempts by shared intent. Keep the semantically fullest and most natural take, often but not mechanically the later one. Delete an earlier attempt only when the retained take fully covers it. Preserve earlier unique subjects, connectives, qualifications, facts, and background. Never join two unfinished attempts to invent a sentence.
5. Preserve deliberate contradictions, dry humor, reversals, emphatic repetition, and normal conversational responses unless they are confirmed retakes.
6. Inspect adjacent repeated openings such as “所以…所以…”, “随着…随着…”, and “他其实…他…”. Compare intent and completeness, not surface wording alone. Search across sentences too.
7. Protect meaningful one-time subjects, connectives, and setup, including “他其实有提到”, “换句话说”, “但是”, and “所以”.
8. Persist keep/remove decisions with source ranges, retake-group evidence, reason, confidence, and any unique information retained. Low-confidence content stays in the cut.

## Assembly

- Use Jianying only for ordinary automatic subtitle recognition and draft playback in this workflow. Do not use 智能剪口播, AI removal of filler words, or one-click speech editing. Make semantic decisions from the full exported transcript and apply them with CapCut Mate.
- Recheck stalled openings that combine fillers, partial restarts, and silence. Protect unique information, but do not preserve a wholly redundant failed setup merely because the recognizer placed it in a separate caption. After user feedback, inspect the remaining timeline for the same pattern and document each local correction.
- Reference complete original media using explicit source and target ranges; keep video and embedded sound together. Do not pre-render subclips or extract audio for draft assembly. If the user explicitly requests independent audio, apply matching edits synchronously. See `capcut-mate.md`.
- Create the editable rough cut with CapCut Mate after analyzing the full, source-timed transcript. Only create a recognition draft when matching timed text is missing; keep it separate from the editing draft.
- Revise locally after the initial assembly. Back up the timeline before any necessary global rebuild.
- Set audioTransitionFrames to 0. No audio/video fades or crossfades.
- Never restore a removed false start, repeated syllable, or speaking mouth shape through picture preroll.
- Picture preroll is allowed only when observed incoming footage is clean silence with no speaking mouth shape. The usual 0–0.25 s range is a search range, not an automatic offset. Otherwise begin near the retained phrase’s true onset.
- Do not add B-roll. Adjust the joint video/audio cut while preserving complete words. Do not separate embedded audio merely to create a split edit; retain uncertain content when no clean joint cut is available.

## Every cut

Play each hard cut with at least 0.8 s before and after. Sampling is forbidden. A screenshot or structural check does not prove an audible seam has passed.

- Within a sentence, cut only at complete word boundaries. Avoid an artificial lead-in around 0.2 s in the second half. Preserve needed breaths, completed word endings, natural mouth movement, and syntactic continuity.
- Between complete sentences, control total blank time across both clip handles within approximately 0.15–0.45 s or less according to delivery; an immediate connection is allowed. Do not add 0.3 s to each side and accidentally create a 0.6 s pause. These values are not a minimum silence to manufacture.
- Usually preserve natural pauses <=0.1 s. Remove meaningless thinking gaps >=0.5 s; judge longer pauses by meaning, emotion, and whether the sentence is actually finished.
- If a long sentence or intonation has not settled, keep a few more frames. Do not leave a large blank lead-in before the next sentence.
- Check both incoming and outgoing mouth shapes, breaths, word endings, total silence, repeated syllables, pops, and unintended frame jumps. Adjust failed cuts and replay them.

## Required acceptance

### 1. Full semantic reread

Read the entire edited transcript. Search again for adjacent and cross-sentence repetitions. Verify no failed starts, unfinished fragments, or superseded retakes remain and no unique valid subject, connective, qualification, setup, reversal, joke, or other information was removed. Retain genuinely uncertain content with an explicit note rather than claim certainty.

### 2. All-cut audiovisual review

Play every hard cut with >=0.8 s of context on each side. Check tails, breaths, mouth shapes, preroll, blank time, repeated syllables, partial sentences, pops, and frame jumps. Verify embedded picture/audio sync (or paired tracks when explicitly requested), contiguous timeline coverage, no unintended overlap, no black frames, and no downstream drift. Structural inspection supplements playback; it never substitutes for it. Recheck every affected seam after a local revision.

Do not report completion while either pass remains unfinished or a failure remains unresolved. Report:

1. major repetitions or failed retakes removed;
2. whether every hard cut was checked;
3. whether sync, no gaps, and no black frames were confirmed.

## Evidence and optional acoustic diagnostics

Keep source transcript and actual Jianying subtitle timings immutable. Record cut decisions and source/output mapping in the job’s state. Do not invent word timing, audio audition, playback evidence, or review-pass booleans. Phrase timing plus verified physical cut boundaries is sufficient for rough-cut-only work.

FFprobe, waveform/silence analysis, and filmstrip inspection may help locate candidate boundaries, but cannot decide meaning or prove audible fluency. Do not use another ASR engine when the user requires Jianying recognition. The inherited automatic trim scripts enforce an older timing profile and may need adaptation before they can validate this standard; do not run a conflicting global finalizer on an already reviewed timeline.
