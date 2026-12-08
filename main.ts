import { mkdirSync, writeFileSync } from "node:fs";

// Entry for the make.fun bounty "Prediction: Solana's Lowest Price in the
// Next 24 Hours". The call: SOL breaks below the Dec 5 wick of $53.02 and
// bottoms at $51.96 as the crypto security selloff flushes stops into the
// $52s, after SOL already lost $60 and cracked the $58.68 24h low on a -17%
// weekly slide. The output is one fixed, deterministic line: no network,
// no external input, the same line on every run.
const line =
  "SOL bottoms at $51.96 \u2014 the $53.02 Dec 5 wick fails and the security selloff flushes stops into the $52s.";

// The gate allows 1 to 180 characters; refuse to write a line that cannot
// pass it instead of silently emitting an invalid entry.
if (line.length < 1 || line.length > 180) {
  throw new Error(`entry line is ${line.length} characters, outside the 1-180 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
