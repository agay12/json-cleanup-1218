import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "// Keep the first record per id, then sort by ascending numeric id.\nconst first = new Map();\nfor (const r of JSON.parse(require(\"node:fs\").readFileSync(0, \"utf8\")))\n  if (!first.has(r.id)) first.set(r.id, r);\nprocess.stdout.write(JSON.stringify(\n  [...first.values()].sort((a, b) => a.id - b.id)));";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, ENTRY_TEXT, "utf8");
console.log("wrote " + target + " (" + ENTRY_TEXT.length + " chars)");
