import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Mint a 'Streak Keeper' badge after seven consecutive daily check-ins that levels up its artwork at 30 and 100 days, so every check-in visibly grows a collectible that a single missed day freezes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
