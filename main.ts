// Marmite Banana Defense
//
// A one-line entry for the make.fun "Defend Your Weirdest Food Combo in
// One Line" bounty. The program does exactly one job: it validates the
// entry line and drops it into the output directory the harness provides,
// so the grader can read it back from entry.txt.
//
// The combo under defence: Marmite and banana on warm toast. Salty yeast
// spread, sweet banana, crisp toast underneath — the argument writes
// itself, and the line below is the whole case for the defence.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The entry itself. One sentence, one line, 154 characters. This exact
// wording is the submission — do not rephrase it, shorten it, or split it.
const ENTRY =
  "Marmite and banana on warm toast: the salty yeast punch keeps the banana's sweetness honest, and the crisp-soft bite is the whole argument.";

// A one-liner has to stay a one-liner. Two hundred characters leaves room
// for the sentence above while still rejecting anything that sprawls into
// a second thought.
const MAX_ENTRY_CHARS = 200;

// The file the harness reads. Its name is fixed by the bounty contract.
const OUTPUT_FILENAME = "entry.txt";

// Anything that makes the entry invalid aborts the run with a message on
// stderr and a non-zero exit, instead of writing a bad file and hoping
// nobody notices.
function abort(reason: string): never {
  console.error(`entry rejected: ${reason}`);
  process.exit(1);
}

// The harness hands us the output directory through the environment. If
// it is missing we have nowhere honest to put the file, so stop here.
function outputDirectory(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (dir === undefined || dir.trim() === "") {
    abort("MAKEFUN_OUTPUT_DIR is not set");
  }
  return resolve(dir);
}

// A defence delivered as a paragraph is not a one-liner. The entry must
// be a single line with no line breaks smuggled inside it.
function requireSingleLine(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    abort("entry must be a single line");
  }
}

// Length is part of the format: too long and the line stops being a
// one-liner, too short (or empty) and there is no defence at all.
function requireSensibleLength(text: string): void {
  if (text.length === 0) {
    abort("entry is empty");
  }
  if (text.length > MAX_ENTRY_CHARS) {
    abort(`entry is ${text.length} chars, over the ${MAX_ENTRY_CHARS} limit`);
  }
  if (text !== text.trim()) {
    abort("entry has leading or trailing whitespace");
  }
}

// Every guard in one place, so the order they run in is obvious.
function validate(text: string): void {
  requireSingleLine(text);
  requireSensibleLength(text);
}

// Write the file, then read it back and compare byte for byte. A write
// that silently lands wrong is worse than a crash, so the round-trip
// check is part of the program, not an afterthought.
function publish(text: string, dir: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, OUTPUT_FILENAME);
  writeFileSync(target, text, "utf8");
  const roundTripped = readFileSync(target, "utf8");
  if (roundTripped !== text) {
    abort("entry.txt did not round-trip byte for byte");
  }
  if (!existsSync(target)) {
    abort("entry.txt is missing after writing");
  }
  return target;
}

function main(): void {
  validate(ENTRY);
  const target = publish(ENTRY, outputDirectory());
  console.log(`wrote ${ENTRY.length}-char entry to ${target}`);
}

main();
