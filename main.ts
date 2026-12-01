// One-Star Reviews of Planet Earth — entry program.
//
// Writes one fixed one-line 1-star review of Planet Earth to
// /output/entry.txt, then self-checks the house gate before exiting:
// the file must be UTF-8 text, 1 to 159 characters, a single line,
// and not only whitespace. Any failure exits non-zero so a broken
// run is never mistaken for a valid entry.
//
// The review is a fixed, hand-written line, so the program is
// deterministic by design — the same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;
const MIN_LEN = 1;
const MAX_LEN = 159;

// The review: a complaint every reader has lived with — too many
// roommates, one shared bathroom, nobody cleans up — scaled to the
// whole planet, with the ocean as the one bathroom.
const REVIEW =
  "One star. Eight billion roommates, one bathroom (the ocean), and not one of them cleans up after themselves.";

// Returns a description of the first gate violation, or null if ok.
function checkGate(text: string): string | null {
  if (text.length < MIN_LEN || text.length > MAX_LEN) {
    return `length ${text.length} outside ${MIN_LEN}..${MAX_LEN}`;
  }
  if (text.trim().length === 0) {
    return "text is only whitespace";
  }
  if (text.includes("\n") || text.includes("\r")) {
    return "text must be a single line";
  }
  for (const ch of text) {
    if (ch.charCodeAt(0) < 0x20) {
      return `text contains control character U+${ch
        .charCodeAt(0)
        .toString(16)
        .padStart(4, "0")}`;
    }
  }
  return null;
}

function fail(message: string): never {
  console.error(`gate failed: ${message}`);
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, REVIEW, "utf8");

// Self-check: read back exactly what was written and gate it.
const written = readFileSync(OUT_PATH, "utf8");
const problem = checkGate(written);
if (problem !== null) {
  fail(problem);
}
if (written !== REVIEW) {
  fail("round-trip mismatch");
}
// Byte-level check: the file bytes must equal the UTF-8 encoding of
// the review, so no encoding surprise can slip past the string check.
const writtenBytes = readFileSync(OUT_PATH);
if (!writtenBytes.equals(Buffer.from(REVIEW, "utf8"))) {
  fail("byte round-trip mismatch");
}

console.log(`wrote ${written.length} chars to ${OUT_PATH}`);
