// Entry for make.fun bounty u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870.
// The entry line is 154 characters (under the 200-character gate).
// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Marmite and banana on warm toast: the salty yeast punch keeps the banana's sweetness honest, and the crisp-soft bite is breakfast finally growing a spine.";

if (entry.length < 1 || entry.length > 199) {
  throw new Error(`entry is ${entry.length} characters; gate requires 1-199`);
}
if (!entry.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}
// The defense must name both foods it pairs: Marmite and banana.
if (!entry.includes("Marmite") || !entry.includes("banana")) {
  throw new Error("entry must name the weird pairing (Marmite + banana)");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length}-character entry to ${join(outDir, "entry.txt")}`);
