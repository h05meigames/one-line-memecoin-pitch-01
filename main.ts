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

// Fail-fast guard inside the write path itself: refuse to write an empty
// line or one over the 160-code-point gate, then verify the bytes on disk.
function writeEntry(line: string, outDir: string): string {
  const points = [...line];
  if (points.length < 1 || points.length > 160) {
    throw new Error(
      `refusing to write entry: line must be 1-160 code points, got ${points.length}`,
    );
  }
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== line) {
    throw new Error("read-back mismatch: entry.txt is not byte-identical");
  }
  return outPath;
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
const outPath = writeEntry(LINE, outDir);
console.log(`wrote ${outPath} (${codePoints.length} code points)`);
