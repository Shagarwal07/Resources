import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const arg = process.argv[2];

const VALID = new Set(["--exp1", "--exp2", "--exp3", "--exp4", "--exp5"]);
if (!arg || !VALID.has(arg)) {
  console.log("Usage: node clean.mjs --exp1 | --exp2 | --exp3 | --exp4 | --exp5");
  process.exit(arg ? 1 : 0);
}

const keepId = arg.slice(5);
const keepExpDir = path.join(ROOT, `exp${keepId}`);
if (!fs.existsSync(keepExpDir)) {
  console.error(`Refusing to clean: exp${keepId} does not exist in ${ROOT}`);
  process.exit(1);
}

const removeTarget = (targetPath) => {
  if (!fs.existsSync(targetPath)) return;
  fs.rmSync(targetPath, { recursive: true, force: true });
  console.log(`[removed] ${path.relative(ROOT, targetPath)}`);
};

for (const id of ["1", "2", "3", "4", "5"]) {
  if (id === keepId) continue;
  removeTarget(path.join(ROOT, `exp${id}`));
  removeTarget(path.join(ROOT, "Antigravity_Prompt", `prompt ${id}`));
  removeTarget(path.join(ROOT, "File_WRITTERN_Prompt", `exp${id}`));
}

removeTarget(path.join(ROOT, "File_WRITTERN_Prompt", "PROMPTS_ALL.txt"));

console.log(`\n[done] Kept only exp${keepId} and its prompts.`);
console.log(`Next: node setup.mjs --exp${keepId}`);
