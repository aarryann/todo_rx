import fs from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function collectJavaScriptFiles(root, directory) {
  const absoluteDirectory = path.join(root, directory);
  let entries;
  try {
    entries = await fs.readdir(absoluteDirectory, { withFileTypes: true });
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }

  const files = [];
  for (const entry of entries) {
    const absolutePath = path.join(absoluteDirectory, entry.name);
    if (entry.isDirectory()) {
      const childDirectory = path.join(directory, entry.name);
      if (childDirectory === path.join("src", "archive")) continue;
      files.push(...await collectJavaScriptFiles(root, childDirectory));
    }
    else if (entry.isFile() && /\.(?:cjs|js|mjs)$/.test(entry.name)) files.push(absolutePath);
  }
  return files;
}

export async function lintJavaScriptFiles(root = projectRoot) {
  const files = [
    path.join(root, "server.mjs"),
    path.join(root, "server-express.mjs"),
    path.join(root, "uno.config.js"),
    ...(await collectJavaScriptFiles(root, "src")),
    ...(await collectJavaScriptFiles(root, "tests")),
    ...(await collectJavaScriptFiles(root, "scripts")),
  ];
  const failures = [];

  for (const file of files) {
    try {
      await fs.access(file);
    } catch (error) {
      if (error.code === "ENOENT") continue;
      throw error;
    }
    const result = spawnSync(process.execPath, ["--check", "--input-type=module"], { input: await fs.readFile(file, "utf8"), encoding: "utf8" });
    if (result.status !== 0) {
      failures.push(`${path.relative(root, file)}: ${result.stderr.trim() || "JavaScript syntax check failed"}`);
    }
  }

  if (failures.length > 0) throw new Error(failures.join("\n"));
  return files.length;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  lintJavaScriptFiles().then((count) => {
    console.log(`Todo RX lint passed (${count} JavaScript files syntax checked).`);
  }).catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
