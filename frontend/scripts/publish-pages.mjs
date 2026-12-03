import { cp, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const root = fileURLToPath(new URL("../../", import.meta.url));
const dist = join(root, "frontend", "dist");

async function includeBuildFile(source, destination) {
  const info = await stat(source);
  if (info.isFile() && info.size <= 1024) {
    const contents = await readFile(source, "utf8");
    if (contents.startsWith("version https://git-lfs.github.com/spec/v1\n")) {
      await rm(destination, { force: true });
      console.log(`Skipped Git LFS pointer: ${source}`);
      return false;
    }
  }
  return true;
}

// Pages is configured to publish the repository root of the main branch.
for (const entry of await readdir(dist)) {
  await cp(join(dist, entry), join(root, entry), {
    recursive: true,
    filter: includeBuildFile,
  });
}
await writeFile(join(root, ".nojekyll"), "");
console.log("GitHub Pages files are ready at the repository root.");
