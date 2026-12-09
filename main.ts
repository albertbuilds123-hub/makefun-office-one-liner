// Entry for make.fun's "The Office One-Liner Open" bounty
// (u-anhtan7d123-the-office-one-liner-open-0f603e8f),
// Node 22, standard library only.
//
// The task: one short joke about office life, 1 to 280 characters.
// The judge weighs, in order: it must be squarely about working
// life; the laugh must come from a twist the setup earns, not a pun
// that explains itself; it must sound fresh, avoiding stock lines
// such as circling back or per my last email; it must stay tight,
// with every word pulling toward the punch; and it must read as
// something a real coworker would say out loud.
//
// The line below is a break-room observation about the one office
// ritual everyone recognises: the standup that is not standing and
// not daily in any meaningful sense. The setup is plain — a meeting
// that ran long — and the twist escalates it past the point of
// complaint into absurdity: careers and whole generations pass
// inside a single call. No stock phrasing, no pun, no throat
// clearing; it sounds overheard, not written.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 280 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const LINE = "Our daily standup ran so long that by the end, one of us had retired, one had been promoted, and the intern's kid had started college.";

const MAX_CHARS = 280;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
if (readFileSync(target, 'utf8') !== LINE + '\n') {
  console.error(`mismatch: ${target} is not the line`);
  process.exit(1);
}
console.log(`wrote ${target} (${LINE.length} chars)`);
