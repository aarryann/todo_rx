import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { lintJavaScriptFiles } from "../scripts/lint.mjs";

const projectRoot = fileURLToPath(new URL("..", import.meta.url));
const hookInstaller = path.join(projectRoot, "scripts", "setup-git-hooks.sh");

function runGit(root, ...args) {
  return execFileSync("git", ["-C", root, ...args], { encoding: "utf8" }).trim();
}

async function temporaryGitRepo(t, prefix) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), prefix));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  runGit(root, "init", "--quiet");
  return root;
}

test("hook installer is repeatable and preserves a custom hooks path", async (t) => {
  const root = await temporaryGitRepo(t, "todo-rx-hooks-test-");
  const hooks = path.join(root, ".githooks");
  await fs.mkdir(hooks);
  for (const name of ["pre-commit", "pre-push"]) {
    const hookPath = path.join(hooks, name);
    await fs.writeFile(hookPath, "#!/bin/sh\nexit 0\n");
    await fs.chmod(hookPath, 0o755);
  }

  execFileSync("sh", [hookInstaller], { cwd: root, stdio: "pipe" });
  execFileSync("sh", [hookInstaller], { cwd: root, stdio: "pipe" });
  assert.equal(runGit(root, "config", "--local", "--get", "core.hooksPath"), ".githooks");
  runGit(root, "config", "--local", "core.hooksPath", "custom-hooks");
  execFileSync("sh", [hookInstaller], { cwd: root, stdio: "pipe" });
  assert.equal(runGit(root, "config", "--local", "--get", "core.hooksPath"), "custom-hooks");
});

test("pre-commit rejects staged whitespace errors", async (t) => {
  const root = await temporaryGitRepo(t, "todo-rx-precommit-test-");
  const hookPath = path.join(root, "pre-commit");
  await fs.copyFile(path.join(projectRoot, ".githooks/pre-commit"), hookPath);
  await fs.chmod(hookPath, 0o755);
  await fs.writeFile(path.join(root, "bad.txt"), "trailing whitespace  \n");
  runGit(root, "add", "bad.txt");
  const result = spawnSync(hookPath, [], { cwd: root, encoding: "utf8" });
  assert.notEqual(result.status, 0);
  assert.match(`${result.stdout}${result.stderr}`, /trailing whitespace/);
});

test("lint checks JavaScript syntax", async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "todo-rx-lint-test-"));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  await fs.mkdir(path.join(root, "src"));
  await fs.writeFile(path.join(root, "src", "good.js"), "const value = 1;\n");
  assert.ok((await lintJavaScriptFiles(root)) > 0);
  await fs.writeFile(path.join(root, "src", "bad.js"), "const = ;\n");
  await assert.rejects(lintJavaScriptFiles(root), /SyntaxError: Unexpected token/);
});

test("pre-push runs pnpm lint, pnpm test, and pnpm build in order", async (t) => {
  const root = await temporaryGitRepo(t, "todo-rx-prepush-test-");
  const bin = path.join(root, "bin");
  const logPath = path.join(root, "commands.log");
  await fs.mkdir(bin);
  const fakePnpm = path.join(bin, "pnpm");
  await fs.writeFile(fakePnpm, `#!/bin/sh\nprintf '%s\\n' "$*" >> '${logPath}'\n`);
  await fs.chmod(fakePnpm, 0o755);
  const hookPath = path.join(root, "pre-push");
  await fs.copyFile(path.join(projectRoot, ".githooks/pre-push"), hookPath);
  await fs.chmod(hookPath, 0o755);

  execFileSync(hookPath, [], { cwd: root, env: { ...process.env, PATH: `${bin}:${process.env.PATH}` } });
  assert.equal(await fs.readFile(logPath, "utf8"), "lint\ntest\nbuild\n");
});

test("pre-push reports a missing pnpm executable", async (t) => {
  const root = await temporaryGitRepo(t, "todo-rx-no-pnpm-test-");
  const hookPath = path.join(root, "pre-push");
  await fs.copyFile(path.join(projectRoot, ".githooks/pre-push"), hookPath);
  await fs.chmod(hookPath, 0o755);
  const result = spawnSync(hookPath, [], { cwd: root, env: { ...process.env, PATH: "/usr/bin:/bin" }, encoding: "utf8" });
  assert.notEqual(result.status, 0);
  assert.match(`${result.stdout}${result.stderr}`, /requires pnpm/);
});
