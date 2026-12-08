import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const formula: string = readFileSync(join(import.meta.dirname, "formula.txt"), "utf8").trim();
const MIN_FORMULA_LENGTH = 1;
const MAX_FORMULA_LENGTH = 280;
const len = [...formula].length;
if (len < MIN_FORMULA_LENGTH || len > MAX_FORMULA_LENGTH) {
  throw new Error(`formula must be ${MIN_FORMULA_LENGTH}-${MAX_FORMULA_LENGTH} characters, got ${len}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), formula, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${[...formula].length} chars)`);
