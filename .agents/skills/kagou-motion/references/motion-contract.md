### 5. Semantic beat map and motion plan

Create `state/beat-map.json` before writing animation code.

Copy `assets/design-system.default.json` to `state/design-system.json`, then change it only when the user or supplied brand requires a different system. 抖音美好体 is the required default display face; missing font media is a blocking preflight failure, not permission to silently fall back.

Every spoken sentence must be represented. Split long sentences into meaningful phrases. Every beat records timing, source, intent, axis, and coverage; only `motion-copy` or approved local-MG beats require motion recipes and micro-events. Caption-only subtitle beats use `mgScope: none` with empty motion fields.

- exact start and end time;
- source transcript segment IDs;
- semantic intent and emphasis;
- A-axis or B-axis treatment;
- one primary motion recipe when motion is approved;
- one `primaryFlowAxis` (`horizontal` or `vertical`) and `visualReference` when motion is approved;
- one `semanticTopology` and an entry anchor at the available timing granularity when motion is approved: `entryAnchorWordId` for real word timings, or `entryAnchorPhraseId` for phrase timings;
- a matching exit anchor (`exitAnchorWordId` or `exitAnchorPhraseId`) and a documented exit offset when motion is approved;
- motion family and transition family when motion is approved;
- micro-event timestamps and topology roles; connector/container events share a `revealGroup`;
- supporting components;
- entrance, hold, and exit timing;
- measured typography and layout bounds;
- collision, face-cover, and safe-area notes.

Run `scripts/check-visual-plan.mjs` while preparing a motion-bearing plan or when `auto` validation is enabled. This check does not add a workflow gate.

For `subtitles`, write exact one-line segmentation to `docs/caption-plan.md`; for `motion-copy`, review complete designed-speech coverage in the beat map and motion plan without a caption plan. Bundle the applicable artifacts with reconciliation, MG mappings, copy, information gain, style, timing, axis, and intentional no-MG passages in one internal creative confirmation package. It is consumed by HyperFrames and does not add a user gate.

If `state/reference-script-annotations.json` contains visual notes, bind each note to the locked recording timeline and list it in the creative confirmation package as `adopted`, `adjusted`, or `rejected`, with its resolved local scope, final treatment, reason, and relevant beat IDs. Plan every unannotated passage normally. Correct or reject a note that conflicts with the recording, available evidence, visual-value rules, protected regions, or coherent axis behavior.

Any later change to caption segmentation, the MG node set or count, on-screen copy, support role, visual style, or axis mode is a plan change. Use `replan` to return to `motion-plan` and regenerate the package. Only parameter-only corrections that preserve the selected nodes, copy, meaning, style family, and axis—such as a small position, size, or easing adjustment—may return directly to implementation.

In `motion-copy` mode, do not add a separate subtitle band; spoken wording appears inside the designed effects. In `subtitles` mode, the locally recognized and recording-reconciled caption file carries complete transcript coverage and the beat map contains only supplemental visuals. The first subtitle-mode deliverable is caption-only; continue into local MG only where the creative confirmation package identifies a semantic node and a protected-region-safe placement. English may support Chinese copy, but cannot replace essential Chinese meaning.

Every subtitle-mode local MG must close one documented viewer cognition gap and follow `docs/subtitle-mg-standard.md`. Record its viewer question, support role, concrete removal loss, visual encoding, still-frame value, attention cost, factual-claim sources, and plain-language term explanations in `state/beat-map.json`. New information without sufficient editorial value is not a reason to add MG.

For `subtitles`, preserve the actual raw timing evidence and align the release wording at its available granularity. Existing SRT post-production follows `docs/postproduction.md`; new recognition follows `docs/capcut-recognition.md`. Write the semantic segmentation to `captions/caption-review-plan.json`. Check transcript completeness, protected terms, function-word isolation, duration, overlap, and measured single-line width. Promote the settled plan to `captions/captions.json` and install timed `.clip` layers in HyperFrames. Word-only helpers are not mandatory for phrase-based input.

### 6. HyperFrames composition

1. Use HyperFrames for media ownership, caption installation, MG, A/B-axis composition, timing, checks, and render.
2. Use HTML/CSS for layout and visual components.
3. Use one paused GSAP timeline registered with HyperFrames. All motion must be deterministic and seek-safe.
4. Keep `<video>` and `<audio>` as direct children of the composition root.
5. Use transforms, opacity, color, and border-radius for motion. Avoid runtime layout measurements and nondeterministic values.
6. Keep the A-roll moving when shown in a picture-in-picture window.
7. Embed 抖音美好体 through `@font-face`. Run `scripts/check-font.sh` when `auto` validation is enabled or when font behavior is in doubt.
8. Measure text in its final font before animation. Reserve room for outline, shadow, rotation, and overshoot at their peak values.
9. Use `scripts/check-information-value.mjs` and `scripts/check-layout-constraints.mjs` when `auto` validation is enabled. They are not additional workflow gates.
10. Preserve `data-motion-contract="enforced"` and the browser contract from the scaffold. Generic container borders, non-token connector colors, decorative labels, and caption-offset drift are blocking failures; HyperFrames remains responsible for computed peak-frame bounds.
11. Put every authored visual inside one `data-motion-group` that declares axis, primary/auxiliary role, active time, face-cover policy, primary flow, and topology. Mark connectors with their reveal group and rendered flow axis. Mark icon/status roots as `data-motion-role="indicator"` and other composite collision boxes as `data-collision-unit`; an intentional overlap exception applies only to the exact unit carrying `data-overlap-policy="intentional"`. Every `data-motion-role="label"` declares `data-information-role` as `evidence`, `explanation`, `calibration`, `organization`, `action`, or `consequence`; these values match Beat Map `supportRole`. The existing browser contract enforces bounds, protected-region separation, A-axis replacement, group lifetime, and primary-flow continuity during timeline updates.
12. Author each MG Beat under `hyperframes/mg/<beat-id>/` as `fragment.html`, `style.css`, and `timeline.mjs`. Beat IDs match `^[a-z0-9][a-z0-9-]*$`; `mg-<beat-id>` is reserved for the generated wrapper. The builder encloses each stylesheet in `@scope (#mg-<beat-id>)`; keep shared declarations in `index.template.html`. Start the authored Beat root hidden, reveal it explicitly on the shared timeline, and let the builder own its hard exit. Run `scripts/build-composition.mjs` before checks or renders; `hyperframes/index.html` is deterministic generated output and must not be edited. Do not ship a placeholder `*.motion.json`; any motion sidecar must match the checked HTML basename and reference real composition selectors.

### 7. A/B-axis direction

- The A-axis is the talking-head footage with designed effects layered over it.
- A-axis effects use replacement, not accumulation: one primary information group and at most one auxiliary group may remain visible. The prior group exits before the next group enters.
- Inside an approved subtitles-mode A-axis MG passage, prefer 1.8–3.0 second information groups. Caption-only passages have no MG cadence requirement.
- Prefer one face-safe A-axis zone. Informative MG may briefly cover the face for up to about three seconds, but the previous group must exit first and groups may not accumulate.
- Anchor portrait A-axis MG in the upper-middle region and let it expand downward when needed; do not place the default focal group directly at frame center. For landscape A-axis MG, prefer the upper-left or upper-right region according to face and evidence placement.
- A-axis surfaces may use localized semi-transparent glass with a restrained blur and the existing typography, borders, shadows, palette and easing. Full-frame glass, haze, or blur is forbidden.
- Every MG declares a horizontal or vertical primary flow. The main chain cannot turn 90 degrees; a secondary-axis branch is allowed only from a terminal node.
- Reuse the visual reference or component named by `visualReference` when only copy, timing, or size changes. A changed primary flow, hierarchy, or animation grammar is a new visual plan.
- The B-axis is a full motion-design stage with the speaker optionally retained in a live circular or shaped window.
- B-axis effects may accumulate within one semantic scene, then exit as a group at that scene boundary. The live PIP remains protected and visibly moving.
- The B-axis PIP exclusion zone is fixed by `design-system.json`; no non-PIP component may overlap it at entrance, peak, hold, or exit. Reserve the zone in CSS before adding lower-third content.
- Use B-axis only when a phrase benefits from a full visual stage. Do not switch axes merely to create activity.
- Avoid rapid A/B/A/B alternation. One coherent B-axis passage is usually stronger than many short cuts.
- The effect may cover the face when the effect is the subject, but it must remain intentional and compositionally balanced.

### 8. Timing and density

- Phrase animation begins within three frames of its acoustic onset unless an intentional anticipation is documented.
- The first meaningful event follows the available word or phrase anchor and appears within 400ms of that anchor. Do not claim word precision from phrase timing. Connector and downstream container events in one reveal group start within two frames.
- In `motion-copy` mode, create a meaningful micro-event every 0.35–0.9 seconds and normally keep major layouts for 1.8–3.5 seconds.
- In `subtitles` mode, only approved local-MG passages use the 0.8–1.8 second supplemental-motion cadence; caption-only passages require no animation.
- A micro-event may reveal a clause, complete a diagram, strike a tool, move a playhead, change hierarchy, or trigger a semantic particle burst. Do not treat every micro-event as a new scene.
- No more than two consecutive phrases may use the same transition family.
- Reusing a complete visual signature requires one `reuseGroup` and a concrete `reuseReason`.
- Use incremental composition only on the B-axis when meaning accumulates. On the A-axis, use the declared replacement cadence instead.
- Hold important words long enough to read. Fleeting symbols and plus signs are defects.
- Decorative loops must continue through their intended scene end; never freeze before the audio ends.
- Each active frame has one primary focal group and one to four supporting elements. More is noise; fewer may be visually empty unless the emptiness is intentional and documented.
- Primary content should occupy roughly 28–65% of the vertical frame. Large blank cards and crowded edge-to-edge panels both fail.

### 8.1 Typography and layout

- For a 1080×1920 vertical video, primary Chinese copy is normally 84–156 px; secondary copy is at least 42 px.
- Display line height stays between 0.92 and 1.12. Body or explanatory copy stays between 1.15 and 1.35.
- Keep at least 54 px horizontal and 88 px vertical canvas clearance. Reserve at least 18 px around outlined or transformed glyphs.
- Panel padding is normally 48–72 px. Never solve crowding by shrinking primary text below the minimum.
- A rendered Chinese line must never end or begin as a single-character orphan. Use a measured single line, balanced multi-line grouping, or an explicit semantic break with at least two visible Chinese characters on each line.
- Primary content should normally sit between 22% and 78% of frame height. The top strip is for small status labels, not the main sentence.
- Empty components are forbidden. A panel must contain copy, an icon, a status, a diagram, or visible animated state.
- Evaluate entrance, peak overshoot, hold, and exit frames. A layout that works only at rest is not valid.

### 9. Validation and delivery

`review` mode:

1. Build the HyperFrames composition and fix failures that prevent it from rendering.
2. Render once at the requested delivery quality. Use a monolithic render by default; use chunked rendering only for a long video or when the user explicitly asks for it.
3. Verify output existence, duration, frame rate, dimensions, and audio stream with FFprobe.
4. Present the file for direct user inspection. These basic checks mean only that the file is structurally usable; they do not judge the edit, animation, or aesthetics.
5. Do not run full automatic validation, a standard preview, or a short sample unless the user explicitly requests one.

`auto` mode:

1. Run the applicable automatic checks in `docs/quality-gates.md` at the existing state transitions. The state machine enforces the rough-cut audit, plan/reconciliation checks, and detailed render receipt; deeper HyperFrames/content diagnostics remain explicit commands when requested.
2. Keep the same state sequence and render the delivery from `composition` to `render`; any diagnostic preview is evidence only and never becomes a state.
3. Reuse unchanged evidence only when the existing contract accepts it; do not present an automated pass as editorial or aesthetic approval.

Only canonical large media persists: immutable `input/source.*`, `roughcut/a-roll.mp4`, HyperFrames input, optional local diagnostics, and `output/final.mp4`. Use `promote-job-media.mjs` for explicit external exports; it must reject immutable input, escaped directories, and approved artifacts. Never scan download folders or delete unregistered user files.

## Gold-standard visual language

The finished reference is not a fixed template. It is a reusable motion grammar.

Use recipes from `recipes/` as semantic building blocks, then redesign their layout and choreography for the current sentence. Never paste the same card, transition, or palette across an entire video.

Required qualities:

- large, expressive typography that can overlap the speaker;
- clean surfaces with controlled color, not global haze or dirt;
- soft but saturated accents, restrained shadows, and selective glass;
- clear foreground, midground, and background depth;
- meaningful icons and components rather than empty colored shapes;
- varied motion families joined by consistent typography and easing;
- high animation density without high visual noise.

Read `docs/visual-language.md` before authoring. Treat its anti-patterns as render blockers.

