// dinner-table-argument-20261202 — entry for make.fun's "The Dinner Table
// Argument Line" (u-hamsyh-the-dinner-table-argument-line-7ea9b9b1).
//
// The program writes one sharp sentence, a single line giving an unpopular
// food opinion, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// It validates the line first, so a bad line fails loudly here instead of
// scoring 0 in the sealed gate.
//
// The line: cereal eaten dry. Everyone at the table has a stake in it —
// breakfast is the one meal nobody escapes — and the take is genuinely
// divisive: half the table will defend the milk, the other half will admit
// they eat the dry handfuls straight from the box. The punch lands on the
// last three words, where a one-liner's punchline belongs, and "sad, soggy
// soup" is the kind of phrase someone would actually blurt out mid-meal.
//
// The line is written with no trailing newline: the sealed gate counts
// every character of /output/entry.txt against the 180 cap, so the file
// must hold exactly the sentence and nothing else.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, an unpopular food opinion (84 characters, well under the
// 180 cap, about 25 words asked for — short enough to land fast).
const LINE =
  "Cereal tastes better dry — milk just turns a crunchy breakfast into sad, soggy soup.";

const MIN_CHARS = 1;
const MAX_CHARS = 180;
const OUTPUT_PATH = "entry.txt";

/** Check the line is a single non-blank line of 1-180 characters. */
function validateLine(line: string): string {
  if (typeof line !== "string" || line.trim().length === 0) {
    throw new Error("line must be non-blank text");
  }
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  return line;
}

/** Validate the line and write it to <outDir>/entry.txt. */
function writeEntry(line: string, outDir: string): string {
  validateLine(line);
  mkdirSync(outDir, { recursive: true });
  const path = join(outDir, OUTPUT_PATH);
  writeFileSync(path, line, "utf8");
  return path;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const written = writeEntry(LINE, outDir);
console.log(`Wrote ${LINE.length}-character one-liner to ${written}`);
