// Late Again: Funniest One-Line Excuse.
// main.ts writes the one-line excuse (one sentence, 138 characters)
// to /output/entry.txt. Node 22 stdlib only; deterministic; no network.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My smart lock updated at 7:04 this morning, changed its own password, and would not open until I apologised to it out loud in the hallway.";

const MAX_CHARS = 159;

const length = [...ENTRY].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}
// One sentence: exactly one terminal period, and no sentence break inside.
if ((ENTRY.match(/\./g) || []).length !== 1 || ENTRY.includes(". ")) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${length} characters)`);
