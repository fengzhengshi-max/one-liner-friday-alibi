import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Good news: I backed everything up. Bad news: I backed it up into the folder I just deleted. Fix scheduled for Monday; optimism scheduled for never.";

// The gate only accepts 1-160 characters: fail loudly instead of
// submitting an entry the scorer would mark invalid.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to /output/entry.txt`);
