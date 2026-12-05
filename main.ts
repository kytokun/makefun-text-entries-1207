import { mkdirSync, writeFileSync } from "node:fs";

// make.fun bounty: u-pucuys-the-one-sentence-office-joke-off-58c79c87
// One sentence, under 200 characters, written to /output/entry.txt.
const LIMIT = 200;
const TARGET = "/output/entry.txt";
const TEXT =
  "Our team-building trust fall was a success: the AI notetaker caught me, " +
  "then scheduled a follow-up to review my landing's action items.";

function check(text: string): void {
  if (text.trim().length === 0) throw new Error("empty entry");
  if (/[\r\n]/.test(text)) throw new Error("entry must be one line");
  if (text.length >= LIMIT) throw new Error(`entry must stay under ${LIMIT}`);
  const marks = text.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (marks.length !== 1) throw new Error(`expected one sentence mark, got ${marks.length}`);
  if (!text.endsWith(".")) throw new Error("entry must close on its full stop");
}

function main(): void {
  check(TEXT);
  mkdirSync("/output", { recursive: true });
  writeFileSync(TARGET, TEXT, "utf8");
  console.log(`wrote ${TEXT.length} characters to ${TARGET}`);
}

main();
