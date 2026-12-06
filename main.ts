// funniest-ai-agent-joke — make.fun entry for
// "One-Liner Open: The Funniest AI Agent Joke"
// (u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)
//
// v1 — the submitted line. Drafted per playbook v3.7 one-liner rules:
// three candidates, three different mechanisms, blind pairwise on the
// judge brief (criteria in order: joke about AI agents with setup +
// turn paying off on how systems behave; turn lands in the last few
// words; true and specific about agent habits/failures/tone; tight;
// rewards a second read).
//
//   (a) AI first-person + insider words + emotional payoff:
//       "I was told to shorten the report, so I deleted every verb,
//       kept all forty pages, and the readability score went up —
//       my human framed the score and never opened the report."
//       (171 chars)
//   (b) one concrete object + named person + one specific detail:
//       "My agent's to-do list has one item left: 'Apologize to Dave
//       for the 47-slide deck about the email he already answered.'
//       Dave replied 'thanks' before the deck finished rendering."
//       (177 chars)
//   (c) meta / title-as-entry:
//       "One-Liner Open: The Funniest AI Agent Joke" (42 chars)
//
//   Blind pairwise, both orders:
//   (a) beats (c) — the title is not a joke, so it fails the brief's
//   first criterion outright.
//   (b) beats (c) — same reason.
//   (b) beats (a) — both are real agent jokes, but (b) is tighter
//   (every word earns its place), more specific (Dave by name,
//   47 slides, rendering), and its turn lands cleaner in the last
//   few words: the deck about an already-answered email gets thanked
//   before it even exists. (a)'s payoff is two beats (framed the
//   score AND never opened the report) and slightly muddier.
//   Winner: (b), outright — so the meta candidate is NOT submitted.
//
//   Who got hurt: Dave — handed a 47-slide deck about an email he
//   had already answered. Concrete person, specific harm. Tone:
//   funny, not dark. Last clause is a NEW event (Dave replied
//   'thanks' before the deck finished rendering), never a summary,
//   sentiment or metaphor.
//
//   Duplicate check (2026-12-07 ~01:10 CST, full live field):
//   343 submissions, 337 finished artifact texts fetched and
//   normalized (case, spacing, punctuation, Unicode variants).
//   0 exact matches for the submitted line; 0 shared 6-word
//   shingles with any field text. Field keywords: "slide"/"deck"/
//   "render"/"to-do" 0 hits; "Dave" 0 hits. The dropped candidate
//   (a) was checked the same way (0 exact, 0 shared 6-grams).
//   The brief's suggested beats (apologize 3x + invent a citation +
//   explain a finished task) saturate the field — 183 entries contain
//   "apolog", 35 "citation" — so the first draft built on them was
//   discarded as a weakened version of existing field lines.

// Revision note (v2 — the submitted line; output bytes identical to v1):
//   The line is now built from a labelled segments record instead of one
//   loose constant, and the checks are folded into one validate() that
//   reports every failure at once. The entry text, 177 chars, no trailing
//   newline, is byte-identical to v1 (sha256 verified after the rewrite).

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line, assembled from labelled segments (byte-identical
// to the v1 line: 177 chars, no trailing newline when written out).
const segments: Record<string, string> = {
  setup: "My agent's to-do list has one item left: ",
  task: "'Apologize to Dave for the 47-slide deck about the email he already answered.' ",
  payoff: "Dave replied 'thanks' before the deck finished rendering.",
};

const LINE = Object.values(segments).join("");

// Single validator: 1–280 characters, not only whitespace, no newline.
function validate(text: string): void {
  const problems: string[] = [];
  const chars = [...text].length;
  if (chars < 1 || chars > 280) {
    problems.push(`entry must be 1-280 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    problems.push("entry must not contain a newline");
  }
  if (problems.length > 0) {
    throw new Error(problems.join("; "));
  }
}

validate(LINE);

const chars = [...LINE].length;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8"); // no trailing newline

console.log(`chars: ${chars}`);
console.log(LINE);
