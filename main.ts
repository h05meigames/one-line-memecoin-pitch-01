import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// One line: a memecoin pitch for OneSockCoin.
const LINE =
  "OneSockCoin is backed 1:1 by the sock your dryer keeps, so holders own half of every pair \u2014 and the mystery is the roadmap.";

const codePoints = [...LINE];
if (codePoints.length < 1 || codePoints.length > 160) {
  throw new Error(`line must be 1-160 code points, got ${codePoints.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be whitespace-only");
}
if (/\r|\n/.test(LINE)) {
  throw new Error("line must be a single line");
}
if (LINE.endsWith("\n") || LINE.endsWith("\r")) {
  throw new Error("line must not end with a newline");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: entry.txt is not byte-identical");
}
console.log(`wrote ${outPath} (${codePoints.length} code points)`);
