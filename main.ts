import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "It works on my machine — my machine is a simulation I run inside the AI, where all bugs are theoretical and the tests pass out of respect.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, text + "\n", "utf8");
