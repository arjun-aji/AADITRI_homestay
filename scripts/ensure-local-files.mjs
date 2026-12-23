import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const SOURCE_DIRS = ["app", "components", "lib", "public"];

function collectFiles(dir, maxDepth = Infinity, depth = 0, out = []) {
  if (!fs.existsSync(dir) || depth > maxDepth) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFiles(full, maxDepth, depth + 1, out);
    } else if (entry.isFile()) {
      out.push(full);
    }
  }
  return out;
}

function isEvicted(filePath) {
  try {
    const st = fs.lstatSync(filePath);
    return st.size > 0 && st.blocks === 0;
  } catch {
    return false;
  }
}

function main() {
  if (process.platform !== "darwin") return;

  // 1. Ensure source & public assets are locally materialized
  const sourceFiles = SOURCE_DIRS.flatMap((dir) => collectFiles(dir));
  const evictedSources = sourceFiles.filter(isEvicted);
  if (evictedSources.length > 0) {
    console.log(
      `[predev] Hydrating ${evictedSources.length} iCloud-evicted project files...`
    );
    for (const file of evictedSources) {
      fs.readFileSync(file);
    }
  }

  // 2. Sample node_modules/next for iCloud dataless eviction
  const nextSample = collectFiles(path.join("node_modules", "next", "dist"), 3).slice(0, 40);
  const evictedDeps = nextSample.filter(isEvicted);
  if (evictedDeps.length > 0) {
    console.warn(
      `[predev] Detected iCloud-evicted files in node_modules (${evictedDeps.length}/${nextSample.length} sampled). Reinstalling local node_modules via npm ci...`
    );
    fs.rmSync("node_modules", { recursive: true, force: true });
    execSync("npm ci", { stdio: "inherit" });
  }
}

main();
