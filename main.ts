import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "I was going to the gym, but my smartwatch said I'd already burned 400 calories walking to the fridge, so I've decided to trust the science and stay home.";

// Defensive guard: the bounty gate requires 1-200 chars, a single line,
// and no trailing newline.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1-200 chars, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read-back verification: what landed on disk must be byte-identical.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: /output/entry.txt differs from ENTRY");
}
