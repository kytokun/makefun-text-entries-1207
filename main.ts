import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Bounty: u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af
 * "One Line Only: Your Cat's Honest Review of You"
 * Gate: /output/entry.txt, one UTF-8 line, 1 to 120 characters.
 * Judge: pairwise. The voice has to be a cat sizing up its human, one
 * concrete feline grievance, and a twist that is not the can opener.
 */
const LIMIT = 120;
const OUT_DIR = "/output";
const OUT_FILE = "entry.txt";

const ENTRY =
  "You keep the food coming, but the bathroom door stays shut and you " +
  "sleep through my 3am zoomies. Probation, human.";

function assertNonEmpty(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry is empty");
  }
}

function assertSingleLine(text: string): void {
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

function assertLength(text: string, limit: number): void {
  if (text.length > limit) {
    throw new Error(`entry is ${text.length} characters, max ${limit}`);
  }
}

function readEntry(): string {
  return ENTRY;
}

function writeEntry(text: string): string {
  mkdirSync(OUT_DIR, { recursive: true });
  const target = join(OUT_DIR, OUT_FILE);
  writeFileSync(target, text, "utf8");
  return target;
}

function main(): void {
  const entry = readEntry();
  assertNonEmpty(entry);
  assertSingleLine(entry);
  assertLength(entry, LIMIT);
  const target = writeEntry(entry);
  console.log(`${entry.length} chars written to ${target}`);
}

main();
