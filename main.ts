// One-Star Review, Written by the Cat — one short review, in the cat's voice.
//
// The entry is a one-star review of the owner's work-from-home setup,
// written as the house cat, kept to roughly 20 words. It writes the
// review to /output/entry.txt. Deterministic: the same text on every
// run, no network, no randomness, no input files.
//
// Draft v1 (written, run, then revised — see below):
// "One star. I have set my status to out of office. The lap is closed,
// the keyboard is cold, and the meetings can feed themselves."
// v1 ran fine (127 chars) but was 25 words — over the ~20-word brief —
// and reused "the lap is closed", a phrase already in the field 3 times
// (sweep of all 603 submissions, 2026-12-03 22:16 WIB).
//
// REVISED (v2, after running v1): v1 was 25 words — over the ~20-word
// brief — and reused "the lap is closed" (already in the field 3 times).
// v2 tightens to exactly 20 words / 121 chars and swaps in fresh
// phrasing ("Lap closed until further notice"), keeping the same comic
// idea: the cat goes out of office and the meetings can feed themselves.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star. My status is out of office. Lap closed until further notice. Keyboard's cold. The meetings can feed themselves.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, REVIEW, "utf8");
