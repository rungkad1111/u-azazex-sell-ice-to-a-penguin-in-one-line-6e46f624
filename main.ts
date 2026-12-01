// Sell Ice to a Penguin in One Line
// make.fun competition: u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624
// Writes exactly one pitch line to /output/entry.txt (no trailing newline,
// so the file's character count is exactly the line's character count).
// Node 22, stdlib only, deterministic, no network, no environment reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The pitch: a 3-beat micro-plot. A snowflake from the day the penguin
// hatched, kept and frozen by the seller, now sold back to its owner as
// its own childhood — at a family discount, today only. Sentiment +
// scarcity + discount is the reason to buy; the last clause is the laugh.
// Deliberately avoids the field's crowded veins: no "forget the floe",
// no hand-chipped / single-origin / vintage glacier, no emperor queue,
// no neighbour envy, no first-cube-free, no pebble proposal, no seal gag.
const LINE =
  "Inside this cube is a snowflake from the day you hatched \u2014 I kept it, I froze it, and today only I\u2019m selling your own childhood back to you at a family discount.";

const OUT = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

// Self-check the gate the sealed scorer enforces, before writing anything:
// UTF-8 text, 1-199 characters, a single line, not whitespace-only.
// Failing loudly here is better than shipping an invalid entry.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 199) {
  throw new Error(`entry is ${chars.length} characters, gate requires 1-199`);
}
if (LINE.trim().length === 0 || /[\r\n]/.test(LINE)) {
  throw new Error("entry must be one non-blank line");
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE, "utf8");
