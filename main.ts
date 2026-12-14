import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My neighbor trapped me in the elevator to show me 400 photos of his air fryer, and jumping out felt ruder than arriving late.";

if (!line) {
  throw new Error("Entry must not be empty.");
}
if ([...line].length > 200) {
  throw new Error(`Entry is ${[...line].length} characters; the limit is 200.`);
}
if (/[\n\r\t]/.test(line)) {
  throw new Error("Entry must be a single line with no newline or tab characters.");
}
if (line !== line.trim()) {
  throw new Error("Entry must not have leading or trailing spaces.");
}
if (/ {2,}/.test(line)) {
  throw new Error("Entry must not contain double spaces.");
}
if (!/[.!?]$/.test(line)) {
  throw new Error("Entry must end with terminal punctuation.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(`${[...line].length} characters`);
