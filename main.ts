// Last Slice, One Line — the whole entry is a single spoken line.
// The slice is not sad about being left; it knows exactly why the lid
// came down so fast, and it is telling on Mark.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'm the last slice and the only witness: I saw Mark take the final breadstick, blame the dog, and shut this lid real fast.";

// The gate accepts 1–140 characters; fail loudly rather than ship a
// line the scorer would refuse if this text is ever edited carelessly.
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry line is ${line.length} characters, outside 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
