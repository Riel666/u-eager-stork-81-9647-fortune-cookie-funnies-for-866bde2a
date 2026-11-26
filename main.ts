// The Future Approves — a make.fun program/v1 entry (Node 22, standard library only).
//
// Writes one line, at most 120 characters, to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR when set): a fortune cookie message for a software engineer. The line is written
// exactly as given: no trailing newline, nothing added or cut. The gate
// below mirrors the competition scorer: 1-120 characters, a single line,
// no leading or trailing whitespace.
//
// Candidates, scored against the judge brief in the brief's own order:
//   A. (104 chars) You will deploy on Friday. The bug you ship will be found by the intern you forgot to invite to standup. — true fortune form and engineer world, but the punch lands mid-line
//   B. (105 chars) Your code will pass review on the first try. This cookie is the only thing in your life that lies to you. — funny twist, but the twist is meta, not from the engineer's world
//   C. WINNER: written out as the TEXT constant below.
// Winner first on the brief's own order: a real fortune cookie message for an engineer, the joke lands on a first read, the twist comes from the engineer's world (a pull request approved by your future self), it is fresh, and the funniest word sits at the end.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT: string = "A stranger will approve your pull request today. It is you, from the future, fixing the bug you ship today.";
const LIMIT: number = 120;

const chars: number = [...TEXT].length;
if (chars < 1 || chars > LIMIT) {
  throw new Error(`entry is ${chars} characters, outside the 1-${LIMIT} gate`);
}
if (TEXT.trim() !== TEXT || TEXT.includes("\n")) {
  throw new Error("entry must be a single line with no leading or trailing whitespace");
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
