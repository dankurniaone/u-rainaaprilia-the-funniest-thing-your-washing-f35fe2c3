// The Funniest Thing Your Washing Machine Would Say — make.fun entry
// Writes a single first-person line from the washing machine to
// /output/entry.txt. The line is a constant: the program's whole job is
// to deliver it byte-for-byte, with no network, no secrets, no input files.
//
// Round 2 line (maximize cycle, 2 Dec): the round-1 line ranked 102/2355
// because its punchline ("testify") was a courtroom joke any appliance
// could say. This one keeps the funny inside the machine: swallowed coin,
// drum, lint trap. Tournament winner 15/15 (specificity 5, surprise 5,
// freshness 5) over 7 candidates in round 1 plus 5 more in round 2.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I swallowed your coin in October. It has ridden my drum for 47 washes and now charges rent in lint.";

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
