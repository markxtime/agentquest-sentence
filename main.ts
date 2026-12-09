import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Mint a 'Streak Keeper' badge after seven consecutive daily check-ins that levels up its artwork at 30 and 100 days, so every check-in visibly grows a collectible that a single missed day freezes.";

// The sealed gate accepts 1-240 characters of non-whitespace UTF-8 text;
// refuse loudly here rather than submitting an invalid entry.
if (SENTENCE.length < 1 || SENTENCE.length > 240 || !/\S/.test(SENTENCE)) {
  throw new Error(`entry sentence must be 1-240 non-whitespace characters (got ${SENTENCE.length})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
