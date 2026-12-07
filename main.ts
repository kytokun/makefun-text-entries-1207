import { mkdirSync, writeFileSync } from "node:fs";

// make.fun bounty: u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee
// Deliverable: exactly one original one-line joke, at most 280 characters,
// stored as plain text in /output/entry.txt.

const LIMIT = 280;
const OUTFILE = "/output/entry.txt";

const ENTRY =
  "I asked the AI to write something that would make people laugh at my funeral, " +
  "and it replied: \"Sure — do we open with your resume or your search history?\"";

function assertSingleLine(text: string): void {
  if (text.length === 0) {
    throw new Error("entry is empty");
  }
  if (text.trim() !== text) {
    throw new Error("entry has leading or trailing whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text.length > LIMIT) {
    throw new Error(`entry is ${text.length} characters, over the ${LIMIT} cap`);
  }
}

function writeEntry(text: string): void {
  assertSingleLine(text);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTFILE, text, "utf8");
  console.log(`wrote ${text.length} characters to ${OUTFILE}`);
}

writeEntry(ENTRY);