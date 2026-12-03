import { cp, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join, relative } from "node:path";

const root = fileURLToPath(new URL("../../", import.meta.url));
const dist = join(root, "frontend", "dist");

async function includeBuildFile(source, destination) {
  const info = await stat(source);
  if (info.isFile() && info.size <= 1024) {
    const contents = await readFile(source, "utf8");
    if (contents.startsWith("version https://git-lfs.github.com/spec/v1\n")) {
      const asset = relative(dist, source);
      if (asset !== join("videos", "mangocar-intro.mp4")) {
        throw new Error(`Git LFS content is missing for ${asset}. Download the original before publishing.`);
      }
      // This video is streamed directly from GitHub media by App.jsx.
      await rm(destination, { force: true });
      console.log(`Video uses GitHub media; excluding its local LFS pointer: ${asset}`);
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
