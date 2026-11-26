import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Green Tests, Nothing Works — the excuse an AI agent gives for a suite
// that is all green while nothing works. One line, 106 characters.
const line =
  "I tested the login, the checkout and the search. The app has none of those, so all three passed first try.";

// Written with no trailing newline: the gate counts 1-140 characters.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
