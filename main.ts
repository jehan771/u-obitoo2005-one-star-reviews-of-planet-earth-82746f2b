// One-Star Reviews of Planet Earth — entry program.
//
// Writes a single one-line 1-star review of Planet Earth to
// /output/entry.txt, then self-checks the house gate before exiting:
// the file must be UTF-8 text, 1 to 159 characters, and not only
// whitespace. Any failure exits non-zero so a broken run is never
// mistaken for a valid entry.
//
// The review itself is a fixed, hand-written line: the program is
// deterministic by design — the same bytes on every run.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";

// The funniest one-line 1-star review of Planet Earth we could write:
// a complaint every reader has lived with, at planetary scale.
const REVIEW =
  "One star. Eight billion roommates, one bathroom (the ocean), " +
  "and not one of them cleans up after themselves.";

function gate(text: string): string | null {
  if (text.length < 1 || text.length > 159) {
    return `length ${text.length} outside 1..159`;
  }
  if (text.trim().length === 0) {
    return "text is only whitespace";
  }
  if (text.includes("\n") || text.includes("\r")) {
    return "text must be a single line";
  }
  return null;
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, REVIEW, "utf8");

// Self-check: read back exactly what was written and gate it.
const written = readFileSync(OUT_PATH, "utf8");
const problem = gate(written);
if (problem !== null) {
  console.error(`gate failed: ${problem}`);
  process.exit(1);
}
if (written !== REVIEW) {
  console.error("gate failed: round-trip mismatch");
  process.exit(1);
}

console.log(`wrote ${written.length} chars to ${OUT_PATH}`);
