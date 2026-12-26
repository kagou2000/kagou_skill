// Installed only in an interval-timed job, next to its unchanged word resolver.
import { resolveBeatRenderWindow as wordWindow, transcriptWordsById as indexWords } from "./word-window-original.mjs";

export function transcriptWordsById(transcript) {
  const words = indexWords(transcript);
  words.phrases = new Map((transcript.segments ?? []).map(phrase => [phrase.id, phrase]));
  return words;
}

export function resolveBeatRenderWindow(beat, map, words) {
  const word = beat.entryAnchorWordId != null || beat.exitAnchorWordId != null;
  const phrase = beat.entryAnchorPhraseId != null || beat.exitAnchorPhraseId != null;
  if (Number(word) + Number(phrase) + Number(beat.timingSource != null) !== 1) {
    throw new Error(`${beat.id}: expected exactly one timing source`);
  }
  if (word) return wordWindow(beat, map, words);

  const { start, end, exitFrames } = beat;
  const exitDuration = exitFrames / map.fps;
  if (![start, end, map.fps, map.duration].every(Number.isFinite) || map.fps <= 0 ||
      start < 0 || end <= start || end > map.duration || !Number.isInteger(exitFrames) ||
      exitFrames < 1 || exitDuration > end - start + 1e-8) {
    throw new Error(`${beat.id}: invalid effect interval or exit duration`);
  }
  let entryAnchorTime = start;
  let exitAnchorTime = end;
  if (phrase) {
    const first = words.phrases.get(beat.entryAnchorPhraseId);
    const last = words.phrases.get(beat.exitAnchorPhraseId);
    if (!first || !last || ![first.start, first.end, last.start, last.end].every(Number.isFinite) ||
        first.start < 0 || first.start >= first.end || last.start >= last.end ||
        last.end > map.duration || first.start > last.start || first.end > last.end) {
      throw new Error(`${beat.id}: missing or invalid phrase anchor`);
    }
    entryAnchorTime = first.start;
    exitAnchorTime = last.end;
  } else if (!["visual", "timecode"].includes(beat.timingSource)) {
    throw new Error(`${beat.id}: expected observed visual timing or an explicit timecode`);
  }
  // Historical phrase-timed jobs finish the exit at the end of the authored interval.
  return { start, end, entryAnchorTime, exitAnchorTime, exitStartTime: end - exitDuration, exitDuration };
}
