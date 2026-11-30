import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line of terrible advice from a fridge to its owner, for make.fun's
// "Your Fridge's Worst Advice" bounty (u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d).
const LINE =
  "That yogurt expired three weeks ago, but expiry dates are just the manufacturer's opinion. Eat it, you look hungry.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back validation: the file on disk must be byte-identical to the line.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  console.error("entry.txt does not match the expected line");
  process.exit(1);
}
