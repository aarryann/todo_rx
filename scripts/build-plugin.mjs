import { spawnSync } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
function runNode(scriptPath, args) {
  const result = spawnSync(process.execPath, [scriptPath, ...args], { cwd: projectRoot, encoding: "utf8" });
  if (result.status !== 0) {
    throw new Error(result.stderr?.trim() || result.stdout?.trim() || `${path.basename(scriptPath)} failed`);
  }
}

runNode(path.join(projectRoot, "node_modules/microrx/dist/compiler/cli.js"), ["--clean", "--manifest", "microrx.plugin.json"]);
runNode(path.join(projectRoot, "node_modules/@unocss/cli/bin/unocss.mjs"), [
  "src/**/*.{html,rx,js,ts}", "-c", "./uno.config.ts", "-o", "dist-plugin/uno.css",
]);
await fs.copyFile(
  path.join(projectRoot, "plugin.manifest.json"),
  path.join(projectRoot, "dist-plugin", "manifest.json"),
);
console.log("Todo RX CLAW plugin payload staged in dist-plugin/");
