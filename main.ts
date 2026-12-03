// Bitcoin Prediction Price Tomorrow — entry program.
//
// Writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node standard library only; offline; deterministic.
// The line is the whole entry: a BTC close forecast for the day after
// entries close, anchored on the December 3 capitulation — panic low,
// slowing outflows, short covering into the weekly close. The number is
// deliberately mid-range: below the $59k breakdown shelf, above the wick.
// Judging is closest-to-actual, so the line carries both the point call
// ($56,500) and the reasoning that pins it to today's flush rather than
// to a round-number guess.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text itself. Do not edit without re-checking the gate:
// 1..280 characters, a single line, not only whitespace.
const TEXT =
  "Bitcoin closes December 6 at $56,500: today's capitulation wick to $50,855 marks the panic low, ETF outflows slow over the weekend, and shorts take profits into the weekly close — a bounce, not a bottom.";

const LIMIT = 280;

function validate(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > LIMIT) {
    throw new Error(`entry.txt must be 1..${LIMIT} characters, got ${points}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  return points;
}

function main(): void {
  const points = validate(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
  console.log(`wrote entry.txt (${points} characters)`);
}

main();
