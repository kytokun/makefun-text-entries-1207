import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Bounty: u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c
 * "Planet Earth v2.0 Patch Notes"
 * Gate: /output/entry.txt, one UTF-8 line, 1 to 180 characters.
 * Judge: pairwise, dry tech/comedy. The line has to read as a real changelog
 * entry for the planet, carry one specific surprise, and keep a straight
 * engineer's face. The drift is measurable (1.7 ms per century), so the joke
 * rests on a fact instead of on a mood.
 */
const LIMIT = 180;
const OUT_DIR = "/output";
const OUT_FILE = "entry.txt";

const ENTRY =
  "Earth v2.0 — Known issue: the day gained 1.7 ms per century; " +
  "the leap-second hotfix is queued but nobody wants to own the deploy.";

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
