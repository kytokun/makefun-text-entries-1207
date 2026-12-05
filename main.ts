import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Bounty: u-pucuys-the-one-sentence-office-joke-off-58c79c87
 * "The One-Sentence Office Joke-Off"
 * Gate: /output/entry.txt, one sentence, under 200 characters.
 * Judge: pairwise blind rounds, humor first, then originality, then clarity.
 */
const LIMIT = 200;
const OUT_DIR = "/output";
const OUT_FILE = "entry.txt";

const ENTRY =
  "Our team-building trust fall was a success: the AI notetaker caught me, " +
  "then scheduled a follow-up to review my landing's action items.";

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
  if (text.length >= limit) {
    throw new Error(`entry is ${text.length} characters, must be under ${limit}`);
  }
}

function assertOneSentence(text: string): void {
  const terminators = text.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (terminators.length !== 1) {
    throw new Error(`entry must hold exactly one sentence mark, got ${terminators.length}`);
  }
  if (!/[.!?]$/.test(text.trim())) {
    throw new Error("entry must finish on its sentence mark");
  }
}

function readEntry(): string {
  // One constant, one string: the graded bytes must not depend on anything else.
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
  assertOneSentence(entry);
  const target = writeEntry(entry);
  console.log(`${entry.length} chars written to ${target}`);
}

main();
