import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Bounty: u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40
 * "One Line Only: The Late-for-Work Excuse Contest"
 * Gate: /output/entry.txt, one UTF-8 line, 1 to 120 characters.
 * Judge: pairwise. The line has to sound like something said at the office
 * door, carry one concrete detail, and land a twist instead of a traffic
 * story. The thermostat is real, the escalation is the joke.
 */
const LIMIT = 120;
const OUT_DIR = "/output";
const OUT_FILE = "entry.txt";

function assertLength(text: string, limit: number): void {
  if (text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > limit) {
    throw new Error(`entry is ${text.length} characters, max ${limit}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

function readEntry(): string {
  return "Sorry I'm late — Dave called 26 degrees 'ambient', and I had to file a climate complaint with HR before I could sit down.";
}

function main(): void {
  const entry = readEntry();
  assertLength(entry, LIMIT);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, OUT_FILE), entry, "utf8");
  console.log(`${entry.length} chars written to ${join(OUT_DIR, OUT_FILE)}`);
}

main();
