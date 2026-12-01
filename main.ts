// One-Star Reviews of Planet Earth — entry program.
//
// Writes a single one-line, one-star review of planet Earth to
// entry.txt in the output directory (MAKEFUN_OUTPUT_DIR, or /output
// when run under the grader). The review is fixed and deterministic:
// the same run always produces the same line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star. 4.5 billion years old and still no customer service: the sky leaks, gravity drops everything, and the Wi-Fi dies in the woods.";

// The gate requires 1-159 characters of non-whitespace UTF-8 text.
// Fail loudly instead of writing an entry the gate would refuse.
if (REVIEW.length < 1 || REVIEW.length > 159 || REVIEW.trim().length === 0) {
  throw new Error(`Review is ${REVIEW.length} chars; must be 1-159.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the gate counts every character in the file,
// so the file holds exactly the review line, nothing else.
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
