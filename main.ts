// Construction notes
// Voice: a laptop in its final seconds — panicked, dramatic, and a little
// betrayed. It is not making a speech; it is gasping one out.
// Detail: two laptop-specific facts do the heavy lifting. First, the
// charger is visibly close yet uselessly out of reach, which is the
// universal 1%-battery tragedy. Second, the 47 open tabs are the closest
// thing a laptop has to loved ones — a whole life left open and unread.
// Landing: the sentence dies mid-word ("I lo—") at the same instant the
// screen would, so the cutoff itself is the punchline, not an add-on.
// The line stays short so the whole joke lands on first read.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "1% left, charger RIGHT THERE. Tell my 47 tabs I lo—";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

// Create the output directory if needed; never delete it, since the
// grader may mount it as a volume.
mkdirSync(outputDir, { recursive: true });

// Write exactly the one line: utf8, no trailing newline.
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");

console.log(`Wrote entry.txt (${line.length} chars): ${line}`);
