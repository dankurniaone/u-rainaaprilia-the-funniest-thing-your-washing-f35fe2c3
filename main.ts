// The Funniest Thing Your Washing Machine Would Say — make.fun entry
// Writes a single first-person line from the washing machine to
// /output/entry.txt. The line is a constant: the program's whole job is
// to deliver it byte-for-byte, with no network, no secrets, no input files.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "47 washes since you cleaned my lint filter. I've kept every fibre, and when I testify, it won't be in your favour.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

// Read back what was written and confirm it is exactly the line:
// a partial or mangled write must fail the run, not ship silently.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== LINE) {
  throw new Error(`entry.txt mismatch: wrote ${written.length} chars, expected ${LINE.length}`);
}

// Self-check against the gate: UTF-8 text, 1-280 characters, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry violates the gate at ${LINE.length} chars`);
}
console.log(`wrote ${LINE.length} chars to ${outDir}/entry.txt`);
