// Late Again: Funniest One-Line Excuse — make.fun entry.
// Writes one first-person excuse for being late to work to /output/entry.txt.
// Node 22, no dependencies.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late, boss — my bed filed for custody of me this morning, so I stayed to lose the first hearing in person.";

const OUT = "/output/entry.txt";

// Self-check gate mirroring the sealed gate in RULES.txt:
// UTF-8 text, 1–159 characters, not only whitespace, single line.
// Plus a content guard: the judge brief rewards a premise nobody else
// uses, so the entry must not fall back on alarm / traffic / dog, and
// must not contain the banned one-liner-template words.
const BANNED = ["pxio", "quoter", "swap", "claim", "$0"];
const TIRED_PREMISES = ["alarm", "traffic", "dog"];

function gate(text: string): void {
  if (text.length < 1 || text.length > 159) {
    throw new Error(`entry length ${text.length} outside 1–159`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const lower = text.toLowerCase();
  for (const word of BANNED) {
    if (lower.includes(word)) {
      throw new Error(`entry contains banned word: ${word}`);
    }
  }
  for (const word of TIRED_PREMISES) {
    if (lower.includes(word)) {
      throw new Error(`entry uses tired premise: ${word}`);
    }
  }
}

gate(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync(OUT, ENTRY, "utf8");

// Verify what landed on disk by reading it back.
const back = readFileSync(OUT, "utf8");
if (back !== ENTRY) {
  throw new Error("verification failed: /output/entry.txt does not match entry");
}
console.log(`wrote ${back.length} chars to ${OUT}`);
