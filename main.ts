// The funniest one-line text from a cat at 3 A.M.
//
// The joke is a household object misbehaving on its own schedule: the
// printer wakes up, produces exactly one blank page, and the cat —
// having done the brave thing and sat on it — sets the one condition
// under which the whole household relocates.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TEXT =
  "your printer woke itself up at 3:03 and printed one blank page. i sat on it. if the next page has my name, we move.";

function outputPath(): string {
  // argv[2] lets a local check write somewhere harmless; the gate
  // path is the default when no argument is given.
  return process.argv[2] ?? process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
}

const path = outputPath();
mkdirSync(dirname(path), { recursive: true });
writeFileSync(path, TEXT + "\n", "utf8");
