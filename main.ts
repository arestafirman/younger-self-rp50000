// One Line to Your Younger Self — entry program.
// Writes the single entry line to <OUTPUT_DIR>/entry.txt (default /output).
// No dependencies, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Kid, keep the Rp50,000 Pakde Slamet slips you at Lebaran — in 2019 you'll need exactly that much for the bus ticket home.";

// Gate: /output/entry.txt must be UTF-8 text of 1–200 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-200 character gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
