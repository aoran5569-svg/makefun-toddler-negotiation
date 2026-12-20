import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const line = "One more story and I sleep FOREVER. That is the deal. Shake on it.";
const gate = 120;
if (!line.trim() || [...line].length > gate || line.includes("\n")) throw new Error("gate");
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line, { mode: 0o644 });
