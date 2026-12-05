import { mkdirSync, writeFileSync } from "node:fs";

// The router's alibi, delivered in its own voice.
const alibi =
  "I didn't drop your call \u2014 I heard your boss say 'quick sync' and staged a rescue.";

mkdirSync("/output", { recursive: true });
// Written with no trailing newline, so the gate counts exactly the line itself.
writeFileSync("/output/entry.txt", alibi, "utf8");
