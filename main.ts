// make.fun entry — "Bitcoin Prediction: Price Tomorrow"
// A falsifiable call with a mechanism, sized as a bounce rather than a bottom.
// The forecast anchors on the December 3 capitulation wick to $50,855 and the
// record ETF outflows that printed the same day: panic lows of that shape tend
// to mean-revert into the weekly close as shorts cover, which is why the call
// targets a partial recovery to $56,500 instead of a full trend reversal.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Bitcoin closes December 6 at $56,500: today's capitulation wick to $50,855 marks the panic low, ETF outflows slow over the weekend, and shorts take profits into the weekly close — a bounce, not a bottom.";

if (TEXT.length < 1 || TEXT.length > 280) {
  throw new Error(`entry must be 1..280 characters, got ${TEXT.length}`);
}
if (TEXT.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote entry.txt (${TEXT.length} characters)`);
