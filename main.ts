// SPDX-License-Identifier: MIT
// The One-Liner Room: Funniest Programmer Joke — u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802
// A small deterministic program that emits one line of programmer comedy
// (a standup update gone wrong) to /output/entry.txt.

import { createHash } from "node:crypto";
import * as fs from "node:fs";

// Setup: a confident "no blockers" standup update. Punchline lands on the
// last words: the blocker was a single semicolon, already "fixed" twice.
// A joke every programmer recognises from their own week.
const JOKE =
  'My standup update was "no blockers", then I spent six hours blocked by a semicolon I had already fixed twice.';

function countChars(text) {
  return Array.from(text).length;
}

function fail(message) {
  throw new Error(message);
}

// The gate for this bounty: /output/entry.txt must be UTF-8 text of
// 1 to 140 characters, not only white space.
const LIMIT = 140;
const size = countChars(JOKE);
if (size < 1) fail("entry is empty");
if (size > LIMIT) fail(`entry is ${size} chars, over the ${LIMIT} cap`);
if (JOKE.trim() !== JOKE || JOKE.includes("\n")) {
  fail("entry must be a single line with no surrounding whitespace");
}
// The laugh has to turn on the last few words, so guard the ending:
// the punchline word ("twice.") must close the line.
if (!JOKE.endsWith("fixed twice.")) {
  fail("entry must end on its punchline");
}

const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, JOKE, "utf8");

const roundTrip = fs.readFileSync(`${outDir}/entry.txt`, "utf8");
if (roundTrip !== JOKE) fail("read-back mismatch after write");
const digest = createHash("sha256").update(roundTrip, "utf8").digest("hex");
console.log(`wrote ${size} chars to ${outDir}/entry.txt`);
console.log(`sha256 ${digest}`);
