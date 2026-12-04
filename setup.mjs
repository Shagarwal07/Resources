import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const arg = process.argv[2];

const VALID = new Set(["--exp1", "--exp2", "--exp3", "--exp4", "--exp5", "--all"]);
if (!arg || !VALID.has(arg)) {
  console.log("Usage: node setup.mjs --exp1 | --exp2 | --exp3 | --exp4 | --exp5 | --all");
  process.exit(arg ? 1 : 0);
}

const targets =
  arg === "--all" ? ["exp1", "exp2", "exp3", "exp4", "exp5"] : [arg.slice(2)];

for (const exp of targets) {
  const dir = path.join(ROOT, exp);
  if (!fs.existsSync(dir)) {
    console.error(`Missing folder: ${dir}`);
    process.exit(1);
  }

  // Copy .env.example -> .env if present (e.g. exp5)
  const envEx = path.join(dir, ".env.example");
  const envFile = path.join(dir, ".env");
  if (fs.existsSync(envEx) && !fs.existsSync(envFile)) {
    fs.copyFileSync(envEx, envFile);
  }

  console.log(`\nInstalling dependencies for ${exp}...`);
  execSync("npm install --include=optional", {
    cwd: dir,
    stdio: "inherit",
    shell: true,
  });

  console.log(`[ready] ${exp} is set up.`);
  console.log(`Next -> cd ${exp}`);
  if (exp === "exp5") {
    console.log(`  Terminal 1 (API): npm run server`);
    console.log(`  Terminal 2 (UI) : npm run dev`);
  } else {
    console.log(`  npm run dev`);
  }
}
