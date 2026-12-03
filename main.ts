// One Line Only: The Late-for-Work Excuse Contest
// Final version — polished in a second pass (see the revision note on LINE).
//
// The program writes exactly ONE line to /output/entry.txt.
// Gate (program/v1): UTF-8 text, 1-120 characters, single line, not blank.
// Deterministic: no randomness, no clock, no input — the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 120;

// The final line (117 characters).
//
// Revision note — what changed from the draft, and why:
//   The draft stopped at one familiar beat ("hid my car keys in the
//   fridge") and then spent its remaining words explaining the search,
//   which pays off nothing. The final line keeps the fridge — a concrete,
//   believable detail you can say straight-faced at the office door —
//   but turns it into a rule-of-three escalation: keys in the fridge,
//   phone in the laundry, and then the twist that lands the laugh and
//   snaps the line back to the workplace: the toddler "somehow got
//   promoted ahead of me". No traffic, no dead alarm, no flat tyre;
//   the lateness is named in the first three words, and the whole
//   excuse is sayable in one breath.
const LINE =
  "Sorry I'm late — my toddler hid my keys in the fridge, my phone in the laundry, and somehow got promoted ahead of me.";

function check(line: string): void {
  if (typeof line !== "string" || line.length === 0) {
    throw new Error("line must be a non-empty string");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`line is ${line.length} chars, over the ${MAX_CHARS}-char cap`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line (no newline characters)");
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
}

check(LINE);

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");

console.log(`wrote ${LINE.length} chars to ${OUTPUT_PATH}`);
