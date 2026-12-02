// One Funny Line: An AI Agent's Week
// Writes a single original line (159 characters) to /output/entry.txt.
// Deterministic: no network, no randomness, no environment input.
// The kit enforces a 160-character gate on the entry, so the line is
// validated against that limit (and against stray newlines) before
// anything is written — a bad line now fails loudly instead of
// silently producing an invalid entry.
import { mkdirSync, writeFileSync } from "node:fs";

// Kit limit: the entry must be a single line of at most 160 characters.
const MAX_ENTRY_LENGTH = 160;

const line =
  "Monday I was brilliant, Wednesday I got rebooted, Friday I apologized for a mistake I made on Tuesday \u2014 and by Sunday I'd forgotten all of it, including you.";

function validateEntry(text: string): void {
  if (text.length > MAX_ENTRY_LENGTH) {
    throw new Error(
      `Entry is ${text.length} characters, exceeding the ${MAX_ENTRY_LENGTH}-character limit.`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("Entry must be a single line.");
  }
}

function writeEntry(text: string): void {
  validateEntry(text);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
}

writeEntry(line);
