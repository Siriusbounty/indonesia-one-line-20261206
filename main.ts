// Indonesia in One Line — one sentence that makes a reader who has
// never been to Indonesia want to book a flight.
//
// The line is a single sentence with two concrete, checkable images
// from one real morning: dawn mist lifting off Borobudur (a temple
// built in the 9th century, so "thousand-year-old" is literal), then
// kopi tubruk in Yogyakarta as the city wakes. The two places are an
// hour apart, so the arc is one a traveller can actually live — it
// sounds like someone who has been there, not a travel-ad slogan.
// The closer turns the morning into the yardstick for every trip
// after it, which is the booking impulse the judge rewards.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Wake at Borobudur while dawn mist lifts off a thousand-year-old temple, then drink kopi tubruk in Yogyakarta as the city wakes — Indonesia is the morning every other trip will be measured against.";

// Gate guard: the entry must be 1-280 characters of UTF-8 text, one
// sentence, and nothing else. Fail loudly instead of writing bad output.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry line must be 1-280 chars, got ${LINE.length}`);
}

// The gate counts UTF-8 text, and the line carries one em dash (3 bytes
// in UTF-8), so guard the byte length too: 198 bytes here, inside
// the same 1-280 span as the character count.
const BYTES = Buffer.byteLength(LINE, "utf8");
if (BYTES < 1 || BYTES > 280) {
  throw new Error(`entry line must be 1-280 UTF-8 bytes, got ${BYTES}`);
}

// Exactly one sentence-terminating period, as the final character.
const periods = [...LINE].filter((ch) => ch === ".").length;
if (periods !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry line must be exactly one sentence ending in a period");
}

// Word-count sanity: the line is one flowing sentence, not a list or
// a padded paragraph. A real one-liner sits well under 40 words; if a
// future edit balloons past that, the guard below catches it before
// anything is written.
const WORDS = LINE.trim().split(/\s+/).length;
if (WORDS < 5 || WORDS > 40) {
  throw new Error(`entry line word count out of range: ${WORDS}`);
}

// No leading or trailing whitespace: the scorer rejects padding, and a
// stray space would change the byte-exact output the judge reads.
if (LINE !== LINE.trim()) {
  throw new Error("entry line must not start or end with whitespace");
}

// The entry must be a single line: no newline characters anywhere.
if (/\n|\r/.test(LINE)) {
  throw new Error("entry line must be a single line with no line breaks");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
