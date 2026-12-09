import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = `Sunday lunch at her parents', her dad asked when we'd start trying. "We weren't trying, it just—wait, she hadn't told you?"`;
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line);
console.log(line);
