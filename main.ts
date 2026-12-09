import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Best AI Shorts Formula — Lock Hook, Caption & Retention.
// A 277-character repeatable formula applied beat by beat to the example
// Short "I Let My AI Farm a Testnet While I Slept" (30 s, faceless):
// hook lock (0-2 s), caption system, retention beat map, tool chain.
const ENTRY =
  "0-2s alarm 06:00 close-up, 'AI FARMED WHILE I SLEPT', voice 'Balance moved-how?' Loop: win? Captions word-by-word Montserrat Bold yellow low, $ green=proof. Beats 02:00/03:30/05:00 1 line each, 12s re-hook, 20s fail, 28s payoff+tomorrow Q. Tools CapCut, ElevenLabs, 9:16 30fps.";

// The sealed gate requires /output/entry.txt to be UTF-8 text of 1-280
// characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-280 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is blank");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars)`);
