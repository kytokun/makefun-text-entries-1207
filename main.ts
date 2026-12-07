import { mkdirSync, writeFileSync } from "node:fs";

// make.fun bounty: u-rainaaprilia-indonesia-in-one-line-13ce195d
// One line, at most 280 characters, selling Indonesia to someone who has
// never been: written as plain text to /output/entry.txt.

const LIMIT = 280;
const OUTFILE = "/output/entry.txt";

const ENTRY =
  "Indonesia is 17,000 islands where breakfast is fried rice at six in the morning, " +
  "the commute is a motorbike through mist, and sunset lingers long enough to make you " +
  "cancel the flight home — come for the beaches, stay for the feeling that leaving is a mistake.";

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