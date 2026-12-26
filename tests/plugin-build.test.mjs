import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL("..", import.meta.url));

test("plugin build emits host-managed MicroRX files without duplicate server or CSR runtime", async () => {
  execFileSync(process.execPath, [path.join(projectRoot, "scripts/build-plugin.mjs")], {
    cwd: projectRoot,
    stdio: "pipe",
  });

  const outputRoot = path.join(projectRoot, "dist-plugin");
  const serverConfig = JSON.parse(await fs.readFile(path.join(outputRoot, "server.json"), "utf8"));
  const pluginManifest = JSON.parse(await fs.readFile(path.join(outputRoot, "manifest.json"), "utf8"));
  assert.equal(serverConfig.server.adapter, "node-http");
  assert.equal(pluginManifest.id, "todo-rx");
  assert.equal(pluginManifest.runtime.configPath, "server.json");
  await fs.access(path.join(outputRoot, "pages.json"));
  await fs.access(path.join(outputRoot, "board", "index.html"));
  await fs.access(path.join(outputRoot, "uno.css"));
  await assert.rejects(fs.access(path.join(outputRoot, "server.mjs")));
  await assert.rejects(fs.access(path.join(outputRoot, "microrx@0.3.js")));
  await assert.rejects(fs.access(path.join(outputRoot, "app.js")));
});
