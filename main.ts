// Describe Your Cat in One Line — entry for
// make.fun competition u-jackxyz72-describe-your-cat-in-one-line-96d0b02e
//
// Writes ONE line (<= 200 characters) describing the cat to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Mochi, a one-eared tabby, wakes me at 3 a.m. by headbutting the bedroom door, then steals my pillow and my side of the bed, and once shoved my grandmother's vase off the shelf just to watch it fall.";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space, on a single line. Refuse to write an
// entry that would fail it instead of submitting a dead line.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-200`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
