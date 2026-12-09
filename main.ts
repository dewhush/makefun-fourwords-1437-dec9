import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = `Sunday lunch at her parents', her dad asked about a baby. "We weren't trying, it just happened—wait, she hadn't told you yet?"`;
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line);
console.log(line);
