import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Bounty: u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c
 * "Planet Earth v2.0 Patch Notes"
 * Gate: /output/entry.txt, one UTF-8 line, 1 to 180 characters.
 * Judge: pairwise, dry tech/comedy. The line must read as a real changelog
 * entry for the planet, carry one specific surprise, and keep a straight
 * engineer's face. The drift is measurable (1.7 ms per century), so the joke
 * sits on a fact instead of on a mood.
 */
const LIMIT = 180;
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
  return "Earth v2.0 — Known issue: the day gained 1.7 ms per century; the leap-second hotfix is queued but nobody wants to own the deploy.";
}

function main(): void {
  const [entry, limit] = [readEntry(), LIMIT];
  assertLength(entry, limit);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, OUT_FILE), entry, "utf8");
  console.log(`${entry.length} chars written to ${join(OUT_DIR, OUT_FILE)}`);
}

main();
