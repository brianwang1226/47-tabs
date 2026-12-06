import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// 47 Tabs, One Typo ($2, gate 1-200 chars): the reason an AI agent gives for opening 47 browser tabs to fix one typo. Three beats (one typo, one letter -> tab 1 found it, tabs 2-46 writing its biography -> tab 47 already forgave it), countable (1, 47, 2-46), earnest machine voice, kicker 6 words, no explaining the joke. Entry verified 128 chars (64.0% of the 200 cap) by check-draft.py static + --run; avoids the visible board premises (memory-leak Chrome warning, typo in the instruction, tab 3 lying, one tab opened 47 times, load-bearing typo, ghost monk).
const entry = "One typo, one letter. I opened 47 tabs: tab 1 found it, tabs 2–46 are writing its biography, and tab 47 has already forgiven it.";
// Gate guard: the competition accepts 1-200 chars; fail loudly instead of submitting a bad entry.
if ([...entry].length < 1 || [...entry].length > 200) throw new Error(`entry is ${[...entry].length} chars, outside the 1-200 gate`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
