import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL("..", import.meta.url));

test("build emits configured pages, route metadata, styles, and assets", async () => {
  execFileSync(process.execPath, [path.join(projectRoot, "node_modules/microrx/dist/compiler/cli.js"), "--clean"], {
    cwd: projectRoot,
    stdio: "pipe",
  });
  execFileSync(process.execPath, [path.join(projectRoot, "node_modules/@unocss/cli/bin/unocss.mjs"),
    "src/**/*.{html,rx,js,ts}", "-c", "./uno.config.ts", "-o", "dist/uno.css",
  ], { cwd: projectRoot, stdio: "pipe" });

  const outputFiles = [
    "dist/server.json",
    "dist/server.mjs",
    "dist/pages.json",
    "dist/board/index.html",
    "dist/board/index.bindings.js",
    "dist/uno.css",
    "dist/data/todos.json",
  ];
  for (const outputFile of outputFiles) {
    assert.equal((await fs.stat(path.join(projectRoot, outputFile))).isFile(), true, `${outputFile} exists`);
  }
});
