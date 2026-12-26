# Quality Checks

The default path is human-reviewed and avoids expensive full machine validation. Rough-cut semantic review and complete seam inspection are still mandatory; machine checks establish structure and media integrity but do not establish aesthetics or release readiness.

The rough-cut review and seam requirements apply only when the Agent creates or changes editorial cuts. For a supplied locked edit, follow `postproduction.md`: reuse timed text, preserve the edit, and check captions, motion layout, and the rendered media without Computer Use or a new rough-cut review. Phrase timing is valid; word-only checks apply only to real word-timed operations.

## Default `review` path

- Keep the original source unchanged.
- Before timeline deletion, read the complete transcript and apply the semantic grouping and unique-content protections in `talking-head-trim-standard.md`.
- After editing, reread the complete edited transcript and inspect every hard cut with at least 0.8 seconds on both sides. Sampling is not allowed.
- Require original-media references and explicit source ranges, embedded audio enabled, no duplicate extracted audio, no fades/crossfades, synchronized contiguous coverage, and no gaps, overlaps, black frames, or downstream drift. Apply paired edits only when independent audio was explicitly requested.
- Open the CapCut timeline and wait for the user's rough-cut decision before exporting.
- After approval, export once, run the basic rough-cut/media lock, and confirm the rough-cut synchronization and continuity invariants above.
- Build the HyperFrames composition, render once, and verify that the delivery has readable video/audio, dimensions, frame rate, duration, and a non-empty file.
- Let the user judge the final captions, MG, timing, semantics, and visual quality.

Do not run the three-threshold acoustic derivation, full snapshot/layout/font/information-value audit, standard-preview comparison, or second encode by default. This does not waive the two mandatory editorial rough-cut passes.

## Explicit `auto` / `fallback-auto` checks

These checks run only when the user selects the automatic path or explicitly asks for the relevant audit:

- rough-cut: three silence thresholds, canonical trim finalization, seam checks, and transcript lock;
- transcript/captions: reconciliation, semantic one-line caption plan, caption installation, and timing checks;
- motion: beat-map, visual-plan, HyperFrames contract, font, layout, and information-value checks;
- delivery: detailed render/media receipt when the renderer produces one, plus FFprobe integrity.

Optional snapshots and reports are evidence artifacts, not approval gates. A short preview can be rendered for a specific visual question without changing the workflow state.

## Authority

The recording is authoritative for spoken content. A supplied reference script is immutable reference evidence. Timing comes from the matching existing subtitle/timed-transcript file, or from a saved CapCut recognition draft when new recognition was needed; retain its real provenance and precision. HyperFrames owns released captions and motion graphics.

The user owns the final editorial and aesthetic decision. Never summarize passing automated checks as “the video is good.”
