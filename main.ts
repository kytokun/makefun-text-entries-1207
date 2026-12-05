import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Bounty: u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40
 * "One Line Only: The Late-for-Work Excuse Contest"
 * Gate: /output/entry.txt, one UTF-8 line, 1 to 120 characters.
 * Judge: pairwise. The line has to sound like something said at the office
 * door, carry one concrete detail, and land a twist instead of a traffic
 * story. The thermostat is real; the escalation to HR is the joke.
 */
const LIMIT = 120;
const OUT_DIR = "/output";
const OUT_FILE = "entry.txt";

const ENTRY =
  "Sorry I'm late — Dave called 26 degrees 'ambient', and I filed a " +
  "climate complaint with HR before I could sit down.";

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
