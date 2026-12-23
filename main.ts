import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Santa's Backup Reindeer: The One-Line Naming Contest
// The whole entry is one line: it names the backup reindeer, lands as a
// joke in one breath, and stays well inside the 160-character gate.
//
// The name does the first half of the work. "Plus-One" is instantly the
// extra guest nobody put on the original list — exactly what a backup
// reindeer is — without reaching for the obvious nose, glow, or GPS gag.
// The second half gives her a job: she matters the night Rudolph cannot
// fly, which is the precise moment a second-string reindeer stops being
// a spare and becomes the story.
const LINE =
  "Meet Plus-One, Santa's backup reindeer: the extra name nobody remembers until Rudolph calls in sick.";

// Gate from the kit rules: UTF-8 text, 1 to 160 characters, one line,
// not only white space. Fail loudly rather than write an invalid entry.
function validate(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("entry line must not be empty or only white space");
  }
  if (trimmed.length > 160) {
    throw new Error(`entry line is ${trimmed.length} characters, over the 160 cap`);
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("entry must be a single line");
  }
  if (!/backup reindeer/i.test(trimmed)) {
    throw new Error("entry must name Santa's backup reindeer");
  }
  return trimmed;
}

const entry = validate(LINE);

// The grader mounts the repository read-only and collects /output/entry.txt.
// Honour MAKEFUN_OUTPUT_DIR when the harness provides it, and never write
// into the repository itself.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
console.log(entry);
