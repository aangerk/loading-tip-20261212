// Funniest Loading Screen Tip for Real Life Wins.
// Writes one loading-screen tip for surviving everyday adult life to
// /output/entry.txt: the body's own startup sound announces that the
// "adulting update" has installed, side effects and all.
// Deterministic: Node standard library only, no network, no randomness, no clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Tip: If your knees play the startup sound when you stand, the adulting update installed — side effects include rent and 47 unread emails.";

// Self-check against the kit gate: 1-160 characters, at most 25 words, one line.
// Word count ignores standalone punctuation (the em dash is not a word),
// which matches how a reader counts; it stays under 25 either way.
const chars = [...LINE].length;
const words = LINE.trim()
  .split(/\s+/)
  .filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
if (chars < 1 || chars > 160) throw new Error(`entry is ${chars} characters`);
if (words > 25) throw new Error(`entry is ${words} words`);
if (LINE.includes("\n")) throw new Error("entry must be one line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
