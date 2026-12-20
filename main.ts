// A toddler's closing argument, offered with a grown-up handshake.
import { mkdirSync as ensureDir, writeFileSync as putFile } from "node:fs";
import { join as joinPath } from "node:path";

const pitch = "One more story and I sleep FOREVER. That is the deal. Shake on it.";
const limit = 120;
const size = [...pitch].length;

if (!pitch.trim() || size > limit || pitch.includes("\n")) {
  throw new Error(`pitch must fit 1-${limit} chars on one line, got ${size}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
ensureDir(outDir, { recursive: true });
putFile(joinPath(outDir, "entry.txt"), pitch, { mode: 0o644 });
console.log(`entry.txt written: ${size} characters, no trailing newline`);
