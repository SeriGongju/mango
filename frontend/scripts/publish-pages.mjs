import { cp, readdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const root = fileURLToPath(new URL("../../", import.meta.url));
const dist = join(root, "frontend", "dist");

// Pages is configured to publish the repository root of the main branch.
for (const entry of await readdir(dist)) {
  await cp(join(dist, entry), join(root, entry), { recursive: true });
}
await writeFile(join(root, ".nojekyll"), "");
console.log("GitHub Pages files are ready at the repository root.");
